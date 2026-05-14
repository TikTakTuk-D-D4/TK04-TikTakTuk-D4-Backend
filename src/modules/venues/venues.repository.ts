import { pool } from "../../db/pool";

export async function selectVenues() {
  const result = await pool.query(`
    SELECT *
    FROM venue
    ORDER BY venue_name ASC
  `);

  return result.rows;
}

export async function selectVenuesById(id: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM venue
    WHERE venue_id = $1
  `,
    [id]
  );

  return result.rows[0];
}

export async function insertVenues(payload: Record<string, unknown>) {
  const { venue_name, address, city, capacity, seating_type } = payload;

  const result = await pool.query(
    `
    INSERT INTO venue
    (venue_name, address, city, capacity, seating_type)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `,
    [venue_name, address, city, capacity, seating_type]
  );

  return result.rows[0];
}

export async function updateVenuesById(
  id: string,
  payload: Record<string, unknown>
) {
  const { venue_name, address, city, capacity, seating_type } = payload;

  const result = await pool.query(
    `
    UPDATE venue
    SET
      venue_name = $1,
      address = $2,
      city = $3,
      capacity = $4,
      seating_type = $5
    WHERE venue_id = $6
    RETURNING *
  `,
    [venue_name, address, city, capacity, seating_type, id]
  );

  return result.rows[0];
}

export async function removeVenuesById(id: string) {
  const result = await pool.query(
    `
    DELETE FROM venue
    WHERE venue_id = $1
    RETURNING *
  `,
    [id]
  );

  return result.rows[0];
}