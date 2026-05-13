import { db } from "./database";

export const runMigrations = async () => {
  const database = await db; // Esperamos la conexión
  (await database).execAsync(`

CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS clientes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  direccion TEXT,
  telefono TEXT,
  saldo_envases INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ordenes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cliente_id INTEGER,
  total REAL NOT NULL,
  estado TEXT DEFAULT 'Pendiente',
  fecha TEXT DEFAULT CURRENT_TIMESTAMP,
  envases_entregados INTEGER DEFAULT 0,
  envases_recibidos INTEGER DEFAULT 0,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE IF NOT EXISTS detalle_orden (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  orden_id INTEGER,
  producto_id INTEGER,
  cantidad INTEGER NOT NULL,
  precio_unitario REAL NOT NULL,
  FOREIGN KEY (orden_id) REFERENCES ordenes(id),
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);

`);
};
