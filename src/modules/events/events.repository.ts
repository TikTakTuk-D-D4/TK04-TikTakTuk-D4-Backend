import { pool } from "../../db/pool";

export async function selectEvents() {
  const result = await pool.query(`
    SELECT *
    FROM event
    ORDER BY event_date ASC
  `);

  return result.rows;
}

export async function selectEventsById(id: string) {
  const result = await pool.query(
    `
    SELECT *
    FROM event
    WHERE event_id = $1
  `,
    [id]
  );

  return result.rows[0];
}

export async function insertEvents(payload: Record<string, unknown>) {
  const {
    event_title,
    venue_id,
    event_date,
    event_time,
    description,
  } = payload;

  const result = await pool.query(
    `
    INSERT INTO event
    (
      event_title,
      venue_id,
      event_date,
      event_time,
      description
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `,
    [event_title, venue_id, event_date, event_time, description]
  );

  return result.rows[0];
}

export async function updateEventsById(
  id: string,
  payload: Record<string, unknown>
) {
  const {
    event_title,
    venue_id,
    event_date,
    event_time,
    description,
  } = payload;

  const result = await pool.query(
    `
    UPDATE event
    SET
      event_title = $1,
      venue_id = $2,
      event_date = $3,
      event_time = $4,
      description = $5
    WHERE event_id = $6
    RETURNING *
  `,
    [event_title, venue_id, event_date, event_time, description, id]
  );

  return result.rows[0];
}

export async function removeEventsById(id: string) {
  const result = await pool.query(
    `
    DELETE FROM event
    WHERE event_id = $1
    RETURNING *
  `,
    [id]
  );

  return result.rows[0];
}