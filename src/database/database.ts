import * as SQLite from "expo-sqlite";

// Cambia esto
export const db = SQLite.openDatabaseAsync("WaterDLS.db");
export const execute = async (query: string, params: any[] = []) => {
  try {
    const result = (await db).runAsync(query, params);
    return result;
  } catch (error) {
    console.log("SQL Error", error);
  }
};
