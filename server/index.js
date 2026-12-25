"use strict";

const express = require("express");
const { attachUser } = require("./auth");
const { config } = require("./config");
const { pool } = require("./db");
const { errorHandler, handle } = require("./http");
const { ensureSchema } = require("./schema");
const authRoutes = require("./routes/auth");
const checklistRoutes = require("./routes/checklist");
const learningRoutes = require("./routes/learning");
const profileRoutes = require("./routes/profile");

const app = express();
app.disable("x-powered-by");

// CORS: пускаем только домены приложения (и localhost для разработки).
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && config.corsOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    res.setHeader(
      "Access-Control-Allow-Headers",
      req.headers["access-control-request-headers"] ?? "Authorization, Content-Type",
    );
    res.setHeader("Access-Control-Max-Age", "86400");
    res.status(204).end();
    return;
  }
  next();
});

app.use(express.json({ limit: "256kb" }));

app.get(
  "/health",
  handle(async (_req, res) => {
    await pool.query("select 1");
    res.json({ ok: true });
  }),
);

app.use("/api", attachUser);
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/checklist", checklistRoutes);
app.use("/api/learning", learningRoutes);

app.use((_req, res) => {
  res.status(404).json({ code: "not_found", message: "Метод API не найден." });
});
app.use(errorHandler);

async function start() {
  if (!config.databaseUrl) {
    console.error("Не задан DATABASE_URL — API не может подключиться к базе данных.");
    process.exit(1);
  }
  await ensureSchema();
  const server = app.listen(config.port, config.host, () => {
    console.log(`Eng App API запущен на ${config.host}:${config.port}`);
  });
  const shutdown = (signal) => {
    console.log(`Получен ${signal}, останавливаем API…`);
    server.close(() => {
      void pool.end().finally(() => process.exit(0));
    });
    setTimeout(() => process.exit(1), 8000).unref();
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

start().catch((err) => {
  console.error("Не удалось запустить API:", err);
  process.exit(1);
});
