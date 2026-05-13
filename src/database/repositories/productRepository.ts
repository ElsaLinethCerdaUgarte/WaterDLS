import { get } from "react-native/Libraries/NativeComponent/NativeComponentRegistry";
import { db } from "../database";

export const ProductRepository = {
  async getAll() {
    const database = await db;
    return database.getAllAsync(`SELECT * FROM productos`);
  },

  async getById(id: number) {
    const database = await db;
    return database.getFirstAsync(`SELECT * FROM productos WHERE id = ?`, [id]);
  },

  async search(term: string) {
    const database = await db;
    const like = `%${term}%`;
    return database.getAllAsync(`SELECT * FROM productos WHERE nombre LIKE ?`, [
      like,
    ]);
  },

  async create(nombre: string, precio: number, stock: number) {
    const database = await db;
    await database.runAsync(
      `INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)`,
      [nombre, precio, stock]
    );
  },

  async updateStock(id: number, stock: number) {
    const database = await db;
    await database.runAsync(`UPDATE productos SET stock = ? WHERE id = ?`, [
      stock,
      id,
    ]);
  },

  async adjustStock(id: number, cantidad: number) {
    const database = await db;
    await database.runAsync(
      `UPDATE productos SET stock = stock + ? WHERE id=?`,
      [cantidad, id]
    );
  },

  async update(id: number, nombre: string, precio: number, stock: number) {
    const database = await db;
    await database.runAsync(
      `UPDATE productos SET nombre = ?, precio = ?, stock = ? WHERE id = ?`,
      [nombre, precio, stock, id]
    );
  },

  async delete(id: number) {
    const database = await db;
    await database.runAsync(`DELETE FROM productos WHERE id = ?`, [id]);
  },

  async isNameUnique(nombre: string, excludeId?: number) {
    const database = await db;
    const query = excludeId
      ? "SELECT COUNT(*) as count FROM productos WHERE nombre = ? AND id != ?"
      : "SELECT COUNT(*) as count FROM productos WHERE nombre = ?";

    const params = excludeId ? [nombre, excludeId] : [nombre];
    const result = await database.getFirstAsync(query, params);
    return (result as any).count === 0;
  },
};
