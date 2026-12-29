"use strict";

function splitList(value) {
  return (value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

const DEFAULT_CORS_ORIGINS = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:4011",
  "http://127.0.0.1:4011",
  "https://sergey4396-eng-app-7bde.twc1.net",
  "https://english.riabinin.net",
];

const config = {
  port: Number(process.env.PORT ?? 4400),
  host: process.env.HOST ?? "127.0.0.1",
  databaseUrl: process.env.DATABASE_URL ?? "",
  databaseSsl: (process.env.DATABASE_SSL ?? "require").toLowerCase(),
  corsOrigins: splitList(process.env.CORS_ORIGINS).length
    ? splitList(process.env.CORS_ORIGINS)
    : DEFAULT_CORS_ORIGINS,
  sessionTtlDays: Number(process.env.SESSION_TTL_DAYS ?? 90),
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS ?? 10),
};

module.exports = { config };
