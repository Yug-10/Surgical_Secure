
import mysql from "mysql2/promise";
import "dotenv/config";

const DB_HOST = (process.env.DB_HOST || "")
  .trim()
  .replace(/^["']|["']$/g, "");

const pool = mysql.createPool({
  host: DB_HOST,
  user: process.env.DB_USER?.trim(),
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME?.trim(),
  port: Number(process.env.DB_PORT?.trim() || 4000),
  ssl: {
    minVersion: "TLSv1.2",
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
