"use strict";

const { Router } = require("express");
const { currentUser, requireAuth } = require("../auth");
const { pool } = require("../db");
const { handle, HttpError } = require("../http");

const router = Router();

function toIso(value) {
  if (!value) {
    return null;
  }
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString();
}

function mapProfile(row) {
  if (!row) {
    return { visitCount: 0, lastVisitAt: null, keyboardLayout: null };
  }
  return {
    visitCount: Number(row.visit_count ?? 0),
    lastVisitAt: toIso(row.last_visit_at),
    keyboardLayout: row.keyboard_layout ?? null,
  };
}

router.use(requireAuth);

router.get(
  "/",
  handle(async (req, res) => {
    const user = currentUser(req);
    const result = await pool.query(
      "select visit_count, last_visit_at, keyboard_layout from profiles where user_id = $1",
      [user.id],
    );
    res.json({ profile: mapProfile(result.rows[0]) });
  }),
);

/** Атомарно увеличивает счётчик заходов текущего пользователя и возвращает профиль. */
router.post(
  "/visit",
  handle(async (req, res) => {
    const user = currentUser(req);
    const result = await pool.query(
      `insert into profiles as p (user_id, visit_count, last_visit_at)
       values ($1, 1, now())
       on conflict (user_id) do update
         set visit_count = p.visit_count + 1,
             last_visit_at = now()
       returning visit_count, last_visit_at, keyboard_layout`,
      [user.id],
    );
    res.json({ profile: mapProfile(result.rows[0]) });
  }),
);

router.patch(
  "/",
  handle(async (req, res) => {
    const user = currentUser(req);
    const layout = (req.body ?? {}).keyboardLayout;
    if (layout !== "us" && layout !== "en") {
      throw new HttpError(400, "invalid_layout", "Некорректная раскладка клавиатуры.");
    }
    const result = await pool.query(
      `insert into profiles (user_id, keyboard_layout)
       values ($1, $2)
       on conflict (user_id) do update
         set keyboard_layout = excluded.keyboard_layout
       returning visit_count, last_visit_at, keyboard_layout`,
      [user.id, layout],
    );
    res.json({ profile: mapProfile(result.rows[0]) });
  }),
);

module.exports = router;
