import { db } from "../database";

export const DetalleOrdenRepository = {
  async create(
    orden_id: number,
    producto_id: number,
    cantidad: number,
    precio_unitario: number
  ) {
    const database = await db;
    await database.runAsync(
      `INSERT INTO detalle_orden (orden_id, producto_id, cantidad, precio_unitario)
       VALUES (?, ?, ?, ?)`,
      [orden_id, producto_id, cantidad, precio_unitario]
    );
  },

  async getByOrdenId(orden_id: number) {
    const database = await db;
    return database.getAllAsync(
      `SELECT d.id, d.cantidad, d.precio_unitario,
              p.nombre AS producto_nombre
       FROM detalle_orden d
       JOIN productos p ON d.producto_id = p.id
       WHERE d.orden_id = ?`,
      [orden_id]
    );
  },
};
