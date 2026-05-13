import type { PoolClient } from "pg";
import { pool } from "../../db/pool";

export type OrderScopeInput = {
  role?: string;
  userId?: string;
  customerId?: string;
  organizerId?: string;
};

export type OrderListQuery = OrderScopeInput & {
  search?: string;
  paymentStatus?: string;
};

export type CreateOrderPayload = OrderScopeInput & {
  user_id?: string;
  customer_id?: string;
  event_id?: string;
  category_id?: string;
  quantity?: number;
  seat_ids?: string[];
  promo_code?: string;
};

export type UpdateOrderPayload = OrderScopeInput & {
  payment_status?: string;
  paymentStatus?: string;
};

type OrderListRow = {
  order_id: string;
  order_date: Date | string;
  payment_status: string;
  total_amount: string | number;
  customer_id: string;
  customer_name: string;
  event_id: string | null;
  event_title: string | null;
  organizer_id: string | null;
  organizer_name: string | null;
  ticket_count: string | number;
  promo_codes: string[] | string | null;
};

type OrderSummary = {
  total_orders: number;
  paid_orders: number;
  pending_orders: number;
  cancelled_orders: number;
  total_revenue: number;
};

const ROLE_ADMIN = "ADMIN";
const ROLE_ORGANIZER = "ORGANIZER";
const ROLE_CUSTOMER = "CUSTOMER";

function normalizeRole(role?: string | null) {
  if (!role) return null;

  const normalized = String(role).trim().toUpperCase();
  if ([ROLE_ADMIN, ROLE_ORGANIZER, ROLE_CUSTOMER].includes(normalized)) {
    return normalized;
  }

  throw new Error("ERROR: Role tidak valid.");
}

function normalizePaymentStatus(value?: string | null) {
  if (!value) return null;

  const normalized = String(value).trim().toUpperCase();
  if (!normalized || normalized === "ALL") return null;
  if (normalized === "PENDING") return "Pending";
  if (normalized === "PAID" || normalized === "LUNAS") return "Paid";
  if (
    normalized === "CANCELLED" ||
    normalized === "CANCELED" ||
    normalized === "DIBATALKAN"
  ) {
    return "Cancelled";
  }

  return null;
}

function toNumber(value: string | number | null | undefined) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function toDateKey(value: Date | string | null | undefined) {
  if (!value) return "";

  if (value instanceof Date) {
    return value.toISOString().slice(0, 10);
  }

  return String(value).slice(0, 10);
}

function normalizePromoCodes(value: OrderListRow["promo_codes"]) {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.filter((item): item is string => Boolean(item));
  }

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => Boolean(item));
    }
  } catch {
    return value
      .replace(/[{}"]/g, "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function mapOrderListRow(row: OrderListRow) {
  return {
    order_id: row.order_id,
    order_date: row.order_date,
    payment_status: row.payment_status,
    total_amount: toNumber(row.total_amount),
    customer_id: row.customer_id,
    customer_name: row.customer_name,
    event_id: row.event_id,
    event_title: row.event_title,
    organizer_id: row.organizer_id,
    organizer_name: row.organizer_name,
    ticket_count: toNumber(row.ticket_count),
    promo_codes: normalizePromoCodes(row.promo_codes),
  };
}

function buildSummary(rows: ReturnType<typeof mapOrderListRow>[]): OrderSummary {
  return rows.reduce<OrderSummary>(
    (summary, row) => {
      const status = row.payment_status.toUpperCase();

      summary.total_orders += 1;

      if (status === "PAID") {
        summary.paid_orders += 1;
        summary.total_revenue += row.total_amount;
      } else if (status === "PENDING") {
        summary.pending_orders += 1;
      } else if (status === "CANCELLED") {
        summary.cancelled_orders += 1;
      }

      return summary;
    },
    {
      total_orders: 0,
      paid_orders: 0,
      pending_orders: 0,
      cancelled_orders: 0,
      total_revenue: 0,
    }
  );
}

function buildOrderScopeConditions(
  scope: OrderScopeInput,
  params: unknown[],
  orderAlias = "o"
) {
  const conditions: string[] = [];
  const role = normalizeRole(scope.role);
  const userId = scope.userId?.trim();
  const customerId = scope.customerId?.trim();
  const organizerId = scope.organizerId?.trim();

  if (role === ROLE_CUSTOMER) {
    if (customerId) {
      params.push(customerId);
      conditions.push(`${orderAlias}.customer_id = $${params.length}::uuid`);
      return conditions;
    }

    if (userId) {
      params.push(userId);
      conditions.push(
        `exists (
          select 1
          from customer c_scope
          where c_scope.customer_id = ${orderAlias}.customer_id
            and c_scope.user_id = $${params.length}::uuid
        )`
      );
      return conditions;
    }

    throw new Error("ERROR: Customer membutuhkan customerId atau userId.");
  }

  if (role === ROLE_ORGANIZER) {
    if (organizerId) {
      params.push(organizerId);
      conditions.push(
        `exists (
          select 1
          from ticket t_scope
          join ticket_category tc_scope on tc_scope.category_id = t_scope.tcategory_id
          join event e_scope on e_scope.event_id = tc_scope.tevent_id
          where t_scope.torder_id = ${orderAlias}.order_id
            and e_scope.organizer_id = $${params.length}::uuid
        )`
      );
      return conditions;
    }

    if (userId) {
      params.push(userId);
      conditions.push(
        `exists (
          select 1
          from ticket t_scope
          join ticket_category tc_scope on tc_scope.category_id = t_scope.tcategory_id
          join event e_scope on e_scope.event_id = tc_scope.tevent_id
          join organizer o_scope on o_scope.organizer_id = e_scope.organizer_id
          where t_scope.torder_id = ${orderAlias}.order_id
            and o_scope.user_id = $${params.length}::uuid
        )`
      );
      return conditions;
    }

    throw new Error("ERROR: Organizer membutuhkan organizerId atau userId.");
  }

  return conditions;
}

async function fetchOrderListRows(
  client: PoolClient,
  query: OrderListQuery,
  options: { orderId?: string } = {}
) {
  const params: unknown[] = [];
  const conditions = buildOrderScopeConditions(query, params);

  if (options.orderId) {
    params.push(options.orderId);
    conditions.push(`o.order_id = $${params.length}::uuid`);
  }

  const search = query.search?.trim();
  if (search) {
    params.push(`%${search}%`);
    conditions.push(`o.order_id::text ilike $${params.length}`);
  }

  if (query.paymentStatus) {
    const paymentStatus = normalizePaymentStatus(query.paymentStatus);
    if (!paymentStatus) {
      throw new Error("ERROR: payment_status tidak valid.");
    }

    params.push(paymentStatus);
    conditions.push(`o.payment_status = $${params.length}`);
  }

  const whereClause = conditions.length
    ? `where ${conditions.join(" and ")}`
    : "";

  const result = await client.query<OrderListRow>(
    `
      select
        o.order_id,
        o.order_date,
        o.payment_status,
        o.total_amount,
        o.customer_id,
        c.full_name as customer_name,
        min(e.event_id::text) as event_id,
        nullif(
          array_to_string(array_remove(array_agg(distinct e.event_title), null), ', '),
          ''
        ) as event_title,
        min(org.organizer_id::text) as organizer_id,
        nullif(
          array_to_string(array_remove(array_agg(distinct org.organizer_name), null), ', '),
          ''
        ) as organizer_name,
        count(distinct t.ticket_id) as ticket_count,
        coalesce(
          json_agg(distinct p.promo_code) filter (where p.promo_code is not null),
          '[]'::json
        ) as promo_codes
      from orders o
      join customer c on c.customer_id = o.customer_id
      left join ticket t on t.torder_id = o.order_id
      left join ticket_category tc on tc.category_id = t.tcategory_id
      left join event e on e.event_id = tc.tevent_id
      left join organizer org on org.organizer_id = e.organizer_id
      left join order_promotion op on op.order_id = o.order_id
      left join promotion p on p.promotion_id = op.promotion_id
      ${whereClause}
      group by
        o.order_id,
        o.order_date,
        o.payment_status,
        o.total_amount,
        o.customer_id,
        c.full_name
      order by o.order_date desc
    `,
    params
  );

  return result.rows.map(mapOrderListRow);
}

async function fetchSingleOrderListRow(
  client: PoolClient,
  id: string,
  query: OrderScopeInput
) {
  const rows = await fetchOrderListRows(client, query, { orderId: id });
  return rows[0] ?? null;
}

async function resolveCustomerId(
  client: PoolClient,
  payload: CreateOrderPayload
) {
  const directCustomerId = payload.customer_id?.trim();
  if (directCustomerId) {
    const customerResult = await client.query<{ customer_id: string }>(
      `
        select customer_id
        from customer
        where customer_id = $1::uuid
      `,
      [directCustomerId]
    );

    if (!customerResult.rowCount) {
      throw new Error("ERROR: Customer tidak ditemukan.");
    }

    return customerResult.rows[0].customer_id;
  }

  const userId = payload.user_id?.trim() ?? payload.userId?.trim();
  if (!userId) {
    throw new Error("ERROR: customer_id atau user_id wajib dikirim.");
  }

  const customerResult = await client.query<{ customer_id: string }>(
    `
      select customer_id
      from customer
      where user_id = $1::uuid
    `,
    [userId]
  );

  if (!customerResult.rowCount) {
    throw new Error("ERROR: Customer tidak ditemukan untuk user tersebut.");
  }

  return customerResult.rows[0].customer_id;
}

function assertAdmin(scope: OrderScopeInput, action: string) {
  const role = normalizeRole(scope.role);
  if (role !== ROLE_ADMIN) {
    throw new Error(`ERROR: Hanya admin yang dapat ${action}.`);
  }
}

function buildTicketCode() {
  return `TTK-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomUUID()
    .replace(/-/g, "")
    .slice(0, 10)
    .toUpperCase()}`;
}

export async function selectOrders(query: OrderListQuery = {}) {
  const client = await pool.connect();

  try {
    const orders = await fetchOrderListRows(client, query);
    return {
      orders,
      summary: buildSummary(orders),
    };
  } finally {
    client.release();
  }
}

export async function selectOrdersById(id: string, query: OrderScopeInput = {}) {
  const client = await pool.connect();

  try {
    const order = await fetchSingleOrderListRow(client, id, query);
    if (!order) {
      throw new Error("ERROR: Order tidak ditemukan atau tidak dapat diakses.");
    }

    const customerResult = await client.query<{
      customer_id: string;
      full_name: string;
      phone_number: string | null;
      user_id: string;
    }>(
      `
        select
          c.customer_id,
          c.full_name,
          c.phone_number,
          c.user_id
        from orders o
        join customer c on c.customer_id = o.customer_id
        where o.order_id = $1::uuid
      `,
      [id]
    );

    const ticketsResult = await client.query<{
      ticket_id: string;
      ticket_code: string;
      category_id: string;
      category_name: string;
      price: string | number;
      event_id: string;
      event_title: string;
      event_datetime: Date | string;
      venue_id: string;
      venue_name: string;
      city: string;
      address: string;
      seats: Array<{
        seat_id: string;
        section: string;
        row_number: string;
        seat_number: string;
      }>;
    }>(
      `
        select
          t.ticket_id,
          t.ticket_code,
          tc.category_id,
          tc.category_name,
          tc.price,
          e.event_id,
          e.event_title,
          e.event_datetime,
          v.venue_id,
          v.venue_name,
          v.city,
          v.address,
          coalesce(
            json_agg(
              distinct jsonb_build_object(
                'seat_id', s.seat_id,
                'section', s.section,
                'row_number', s.row_number,
                'seat_number', s.seat_number
              )
            ) filter (where s.seat_id is not null),
            '[]'::json
          ) as seats
        from ticket t
        join ticket_category tc on tc.category_id = t.tcategory_id
        join event e on e.event_id = tc.tevent_id
        join venue v on v.venue_id = e.venue_id
        left join has_relationship hr on hr.ticket_id = t.ticket_id
        left join seat s on s.seat_id = hr.seat_id
        where t.torder_id = $1::uuid
        group by
          t.ticket_id,
          t.ticket_code,
          tc.category_id,
          tc.category_name,
          tc.price,
          e.event_id,
          e.event_title,
          e.event_datetime,
          v.venue_id,
          v.venue_name,
          v.city,
          v.address
        order by t.ticket_code asc
      `,
      [id]
    );

    const promotionsResult = await client.query<{
      promotion_id: string;
      promo_code: string;
      discount_type: string;
      discount_value: string | number;
      start_date: Date | string;
      end_date: Date | string;
      usage_limit: number;
    }>(
      `
        select
          p.promotion_id,
          p.promo_code,
          p.discount_type,
          p.discount_value,
          p.start_date,
          p.end_date,
          p.usage_limit
        from order_promotion op
        join promotion p on p.promotion_id = op.promotion_id
        where op.order_id = $1::uuid
        order by p.promo_code asc
      `,
      [id]
    );

    return {
      ...order,
      customer: customerResult.rows[0] ?? null,
      tickets: ticketsResult.rows.map((ticket) => ({
        ...ticket,
        price: toNumber(ticket.price),
      })),
      promotions: promotionsResult.rows.map((promotion) => ({
        ...promotion,
        discount_value: toNumber(promotion.discount_value),
      })),
    };
  } finally {
    client.release();
  }
}

export async function insertOrders(payload: CreateOrderPayload) {
  const role = normalizeRole(payload.role);
  if (role && role !== ROLE_CUSTOMER) {
    throw new Error("ERROR: Hanya customer yang dapat membuat order.");
  }

  const eventId = payload.event_id?.trim();
  const categoryId = payload.category_id?.trim();
  const quantity = Number(payload.quantity);
  const promoCode = payload.promo_code?.trim();
  const seatIds = Array.isArray(payload.seat_ids)
    ? payload.seat_ids.filter(Boolean)
    : [];

  if (!eventId) {
    throw new Error("ERROR: event_id wajib dikirim.");
  }

  if (!categoryId) {
    throw new Error("ERROR: category_id wajib dikirim.");
  }

  if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 10) {
    throw new Error("ERROR: quantity harus bilangan bulat antara 1 sampai 10.");
  }

  if (seatIds.length && seatIds.length !== quantity) {
    throw new Error(
      "ERROR: Jumlah seat_ids harus sama dengan jumlah tiket yang dibeli."
    );
  }

  if (new Set(seatIds).size !== seatIds.length) {
    throw new Error("ERROR: seat_ids tidak boleh duplikat.");
  }

  const client = await pool.connect();

  try {
    await client.query("begin");

    const customerId = await resolveCustomerId(client, payload);

    const categoryResult = await client.query<{
      category_id: string;
      category_name: string;
      price: string | number;
      quota: number;
      event_id: string;
      event_title: string;
      event_datetime: Date | string;
      event_date: string;
      venue_id: string;
    }>(
      `
        select
          tc.category_id,
          tc.category_name,
          tc.price,
          tc.quota,
          e.event_id,
          e.event_title,
          e.event_datetime,
          e.event_datetime::date::text as event_date,
          e.venue_id
        from ticket_category tc
        join event e on e.event_id = tc.tevent_id
        where tc.category_id = $1::uuid
          and e.event_id = $2::uuid
      `,
      [categoryId, eventId]
    );

    if (!categoryResult.rowCount) {
      throw new Error(
        "ERROR: Kategori tiket tidak ditemukan untuk event yang dipilih."
      );
    }

    const category = categoryResult.rows[0];

    if (seatIds.length) {
      const seatResult = await client.query<{ seat_id: string }>(
        `
          select seat_id
          from seat
          where venue_id = $1::uuid
            and seat_id = any($2::uuid[])
        `,
        [category.venue_id, seatIds]
      );

      if (seatResult.rowCount != seatIds.length) {
        throw new Error(
          "ERROR: Ada kursi yang tidak ditemukan pada venue event ini."
        );
      }

      const occupiedSeatResult = await client.query<{
        seat_id: string;
        section: string;
        row_number: string;
        seat_number: string;
      }>(
        `
          select
            s.seat_id,
            s.section,
            s.row_number,
            s.seat_number
          from has_relationship hr
          join ticket t on t.ticket_id = hr.ticket_id
          join ticket_category tc on tc.category_id = t.tcategory_id
          join seat s on s.seat_id = hr.seat_id
          where tc.tevent_id = $1::uuid
            and hr.seat_id = any($2::uuid[])
        `,
        [eventId, seatIds]
      );

      if (occupiedSeatResult.rowCount) {
        const takenSeat = occupiedSeatResult.rows[0];
        throw new Error(
          `ERROR: Kursi ${takenSeat.section}-${takenSeat.row_number}${takenSeat.seat_number} sudah terpakai untuk event ini.`
        );
      }
    }

    const price = toNumber(category.price);
    const subtotal = price * quantity;

    let totalAmount = subtotal;
    let promotionId: string | null = null;

    if (promoCode) {
      const promotionResult = await client.query<{
        promotion_id: string;
        promo_code: string;
        discount_type: string;
        discount_value: string | number;
        start_date: Date | string;
        end_date: Date | string;
        usage_limit: number;
        used_count: string | number;
      }>(
        `
          select
            p.promotion_id,
            p.promo_code,
            p.discount_type,
            p.discount_value,
            p.start_date,
            p.end_date,
            p.usage_limit,
            count(op.order_id) as used_count
          from promotion p
          left join order_promotion op on op.promotion_id = p.promotion_id
          where upper(p.promo_code) = upper($1)
          group by
            p.promotion_id,
            p.promo_code,
            p.discount_type,
            p.discount_value,
            p.start_date,
            p.end_date,
            p.usage_limit
        `,
        [promoCode]
      );

      if (!promotionResult.rowCount) {
        throw new Error(`ERROR: Kode promo ${promoCode} tidak ditemukan.`);
      }

      const promotion = promotionResult.rows[0];
      const usedCount = toNumber(promotion.used_count);
      const usageLimit = toNumber(promotion.usage_limit);
      const eventDate = category.event_date;
      const promoStart = toDateKey(promotion.start_date);
      const promoEnd = toDateKey(promotion.end_date);

      if (Number.isFinite(usageLimit) && usageLimit > 0 && usedCount >= usageLimit) {
        throw new Error(
          `ERROR: Batas penggunaan promo ${promotion.promo_code} telah habis.`
        );
      }

      if (eventDate < promoStart || eventDate > promoEnd) {
        throw new Error(
          `ERROR: Promo ${promotion.promo_code} tidak berlaku untuk tanggal event ${category.event_title}.`
        );
      }

      const discountValue = toNumber(promotion.discount_value);
      const discount =
        promotion.discount_type === "PERCENTAGE"
          ? subtotal * (discountValue / 100)
          : discountValue;

      totalAmount = Math.max(subtotal - discount, 0);
      promotionId = promotion.promotion_id;
    }

    const orderId = crypto.randomUUID();
    await client.query(
      `
        insert into orders (
          order_id,
          order_date,
          payment_status,
          total_amount,
          customer_id
        )
        values ($1::uuid, now(), 'Pending', $2, $3::uuid)
      `,
      [orderId, totalAmount, customerId]
    );

    if (promotionId) {
      await client.query(
        `
          insert into order_promotion (
            order_promotion_id,
            promotion_id,
            order_id
          )
          values ($1::uuid, $2::uuid, $3::uuid)
        `,
        [crypto.randomUUID(), promotionId, orderId]
      );
    }

    const createdTicketIds: string[] = [];
    for (let index = 0; index < quantity; index += 1) {
      const ticketId = crypto.randomUUID();
      createdTicketIds.push(ticketId);

      await client.query(
        `
          insert into ticket (
            ticket_id,
            ticket_code,
            tcategory_id,
            torder_id
          )
          values ($1::uuid, $2, $3::uuid, $4::uuid)
        `,
        [ticketId, buildTicketCode(), categoryId, orderId]
      );
    }

    for (let index = 0; index < seatIds.length; index += 1) {
      await client.query(
        `
          insert into has_relationship (
            seat_id,
            ticket_id
          )
          values ($1::uuid, $2::uuid)
        `,
        [seatIds[index], createdTicketIds[index]]
      );
    }

    const createdOrder = await fetchSingleOrderListRow(client, orderId, {
      role: ROLE_CUSTOMER,
      customerId,
    });

    await client.query("commit");
    return createdOrder;
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}

export async function updateOrdersById(
  id: string,
  payload: UpdateOrderPayload
) {
  assertAdmin(payload, "mengubah status order");

  const paymentStatus = normalizePaymentStatus(
    payload.payment_status ?? payload.paymentStatus
  );

  if (!paymentStatus) {
    throw new Error("ERROR: payment_status tidak valid.");
  }

  const client = await pool.connect();

  try {
    const updateResult = await client.query<{ order_id: string }>(
      `
        update orders
        set payment_status = $1
        where order_id = $2::uuid
        returning order_id
      `,
      [paymentStatus, id]
    );

    if (!updateResult.rowCount) {
      throw new Error("ERROR: Order tidak ditemukan.");
    }

    const updatedOrder = await fetchSingleOrderListRow(client, id, {
      role: ROLE_ADMIN,
    });

    return updatedOrder;
  } finally {
    client.release();
  }
}

export async function removeOrdersById(id: string, scope: OrderScopeInput = {}) {
  assertAdmin(scope, "menghapus order");

  const client = await pool.connect();

  try {
    await client.query("begin");

    const existingOrder = await fetchSingleOrderListRow(client, id, {
      role: ROLE_ADMIN,
    });

    if (!existingOrder) {
      throw new Error("ERROR: Order tidak ditemukan.");
    }

    await client.query(
      `
        delete from has_relationship
        where ticket_id in (
          select ticket_id
          from ticket
          where torder_id = $1::uuid
        )
      `,
      [id]
    );

    await client.query(
      `
        delete from ticket
        where torder_id = $1::uuid
      `,
      [id]
    );

    await client.query(
      `
        delete from order_promotion
        where order_id = $1::uuid
      `,
      [id]
    );

    await client.query(
      `
        delete from orders
        where order_id = $1::uuid
      `,
      [id]
    );

    await client.query("commit");

    return {
      deleted: true,
      order: existingOrder,
    };
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}
