import { db } from "../database";

export const ClienteRepository = {
  async getAll() {
    const database = await db;
    return database.getAllAsync(`SELECT * FROM clientes`);
  },

  async getById(id: number) {
    const database = await db;
    return database.getFirstAsync(`SELECT * FROM clientes WHERE id = ?`, [id]);
  },

  async search(term: string) {
    const database = await db;
    const like = `%${term}%`;
    return database.getAllAsync(
      `SELECT * FROM clientes WHERE nombre LIKE ? OR telefono LIKE ?`,
      [like, like]
    );
  },

  async create(
    nombre: string,
    direccion: string,
    telefono: string,
    saldo_envases: number
  ) {
    const database = await db;
    await database.runAsync(
      `INSERT INTO clientes (nombre, direccion, telefono, saldo_envases) VALUES (?, ?, ?, ?)`,
      [nombre, direccion, telefono, saldo_envases]
    );
  },
  async update(
    id: number,
    nombre: string,
    direccion: string,
    telefono: string,
    saldo_envases: number
  ) {
    const database = await db;
    await database.runAsync(
      `UPDATE clientes SET nombre = ?, direccion = ?, telefono = ?, saldo_envases = ? WHERE id = ?`,
      [nombre, direccion, telefono, saldo_envases, id]
    );
  },

  async delete(id: number) {
    const database = await db;
    await database.runAsync(`DELETE FROM clientes WHERE id = ?`, [id]);
  },

  async isNameUnique(nombre: string, excludeId?: number) {
    const database = await db;
    const query = excludeId
      ? "SELECT COUNT(*) as count FROM clientes WHERE nombre = ? AND id != ?"
      : "SELECT COUNT(*) as count FROM clientes WHERE nombre = ?";

    const params = excludeId ? [nombre, excludeId] : [nombre];
    const result = await database.getFirstAsync(query, params);
    return (result as any).count === 0;
  },
};
