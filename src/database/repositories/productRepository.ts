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

  async delete(id: number) {
    const database = await db;
    await database.runAsync(`DELETE FROM productos WHERE id = ?`, [id]);
  },
};
