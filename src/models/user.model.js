import { pool } from "../db/pool.js";

export const User = {
  async findByCorreo(correo) {
    const res = await pool.query(
      `SELECT u.*, ur.rol
       FROM usuario u
       JOIN usuario_rol ur ON ur.usuario_id = u.id_usuario
       WHERE ur.correo_rol = $1 AND ur.estado = 'activo'
       LIMIT 1`,
      [correo]
    );
    return res.rows[0] || null;
  },

  async findById(id) {
    const res = await pool.query(
      `SELECT u.*, ur.rol
       FROM usuario u
       JOIN usuario_rol ur ON ur.usuario_id = u.id_usuario
       WHERE u.id_usuario = $1 AND ur.estado='activo'
       LIMIT 1`,
      [id]
    );
    return res.rows[0] || null;
  },

  async updatePassword(id, passwordHash) {
    await pool.query(
      `UPDATE usuario SET password=$1 WHERE id_usuario=$2`,
      [passwordHash, id]
    );
  }
};
