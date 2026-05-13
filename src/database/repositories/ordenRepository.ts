import { db } from "../database";

export const OrdenRepository = {
  async create(
    cliente_id: number | null,
    total: number,
    envases_entregados: number,
    envases_recibidos: number,
    estado: string = "Completada"
  ) {
    const database = await db;
    return database.runAsync(
      `INSERT INTO ordenes (cliente_id, total, estado, envases_entregados, envases_recibidos)
       VALUES (?, ?, ?, ?, ?)`,
      [cliente_id, total, estado, envases_entregados, envases_recibidos]
    );
  },

  async getAll() {
    const database = await db;
    return database.getAllAsync(`
      SELECT o.id, o.total, o.estado, o.fecha,
             o.envases_entregados, o.envases_recibidos,
             c.nombre AS cliente_nombre
      FROM ordenes o
      LEFT JOIN clientes c ON o.cliente_id = c.id
      ORDER BY o.fecha DESC
    `);
  },

  async getById(id: number) {
    const database = await db;
    return database.getFirstAsync(
      `SELECT o.*, c.nombre AS cliente_nombre
       FROM ordenes o
       LEFT JOIN clientes c ON o.cliente_id = c.id
       WHERE o.id = ?`,
      [id]
    );
  },

  async updateEstado(
    id: number,
    estado: "Pendiente" | "Completada" | "Anulada"
  ) {
    const database = await db;
    await database.runAsync(`UPDATE ordenes SET estado = ? WHERE id = ?`, [
      estado,
      id,
    ]);
  },
};
