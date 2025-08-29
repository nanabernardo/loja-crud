import sqlite3 from "sqlite3";
import { open } from "sqlite";

//abre/cria o arquivo store.db (persistente)
const db = await open({
  filename: "./store.db",
  driver: sqlite3.Database,
});

// cria a tabela se não existir
await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        quantity INTEGER NOT NULL CHECK (quantity >= 0),
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);



export default db;
