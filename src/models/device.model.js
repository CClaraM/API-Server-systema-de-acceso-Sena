import { pool } from "../db/pool.js";

export const Device = {
  async create({ deviceKey, regional, centro, ambiente, config }) {
    const now = new Date();
    const res = await pool.query(
      `INSERT INTO devices (device_key, regional, centro, ambiente, config, last_seen_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [deviceKey, regional, centro, ambiente, config, now]
    );
    return res.rows[0];
  },

  async updateLastSeen(deviceId) {
    await pool.query(
      `UPDATE devices
       SET last_seen_at=$1
       WHERE id=$2`,
      [new Date(), deviceId]
    );
  },

  async existsActive(deviceId) {
    const res = await pool.query(
      `SELECT id FROM devices WHERE id=$1 AND is_active=true`,
      [deviceId]
    );
    return res.rows.length > 0;
  }
};
