"use strict";

const { Pool } = require("pg");
const { config } = require("./config");

if (!config.databaseUrl) {
  // Не роняем процесс на этапе импорта: понятная ошибка появится при старте.
  console.error("DATABASE_URL не задан — API не сможет подключиться к базе данных.");
}

const sslDisabled = config.databaseSsl === "disable";
const ssl = sslDisabled ? undefined : { rejectUnauthorized: false };

const pool = new Pool({
  connectionString: config.databaseUrl,
  ssl,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
});

pool.on("error", (err) => {
  console.error("Неожиданная ошибка пула PostgreSQL:", err);
});

async function query(text, params = []) {
  const result = await pool.query(text, params);
  return { rows: result.rows, rowCount: result.rowCount ?? 0 };
}

module.exports = { pool, query };
