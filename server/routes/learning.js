"use strict";

const { Router } = require("express");
const { currentUser, requireAuth } = require("../auth");
const { pool } = require("../db");
const { handle, HttpError } = require("../http");
const { MAX_BULK_ITEMS, parseItemId, parseStepId } = require("../ids");

const router = Router();

function toIso(value) {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString();
}

function mapRow(row) {
  return {
    itemId: row.item_id,
    stepId: row.step_id,
    updatedAt: toIso(row.updated_at),
  };
}

router.use(requireAuth);

router.get(
  "/",
  handle(async (req, res) => {
    const user = currentUser(req);
    const result = await pool.query(
      `select item_id, step_id, updated_at
       from learning_progress
       where user_id = $1 and done = true
       order by item_id, step_id`,
      [user.id],
    );
    res.json({ items: result.rows.map(mapRow) });
  }),
);

router.put(
  "/:itemId/:stepId",
  handle(async (req, res) => {
    const user = currentUser(req);
    const itemId = parseItemId(req.params.itemId);
    const stepId = parseStepId(req.params.stepId);
    const result = await pool.query(
      `insert into learning_progress (user_id, item_id, step_id, done, updated_at)
       values ($1, $2, $3, true, now())
       on conflict (user_id, item_id, step_id) do update
         set done = true, updated_at = now()
       returning item_id, step_id, updated_at`,
      [user.id, itemId, stepId],
    );
    res.json({ item: mapRow(result.rows[0]) });
  }),
);

router.delete(
  "/:itemId/:stepId",
  handle(async (req, res) => {
    const user = currentUser(req);
    const itemId = parseItemId(req.params.itemId);
    const stepId = parseStepId(req.params.stepId);
    await pool.query(
      "delete from learning_progress where user_id = $1 and item_id = $2 and step_id = $3",
      [user.id, itemId, stepId],
    );
    res.status(204).end();
  }),
);

/** Массовая загрузка выполненных шагов (перенос гостевого прогресса в профиль). */
router.post(
  "/bulk",
  handle(async (req, res) => {
    const user = currentUser(req);
    const rawItems = (req.body ?? {}).items;
    if (!Array.isArray(rawItems) || rawItems.length > MAX_BULK_ITEMS) {
      throw new HttpError(400, "invalid_items", "Некорректный список шагов.");
    }
    const seen = new Map();
    for (const raw of rawItems) {
      const entry = raw ?? {};
      const itemId = parseItemId(entry.itemId);
      const stepId = parseStepId(entry.stepId);
      seen.set(`${itemId}::${stepId}`, [itemId, stepId]);
    }
    const pairs = Array.from(seen.values());
    if (pairs.length > 0) {
      await pool.query(
        `insert into learning_progress (user_id, item_id, step_id, done, updated_at)
         select $1, i.item_id, i.step_id, true, now()
         from unnest($2::text[], $3::text[]) as i(item_id, step_id)
         on conflict (user_id, item_id, step_id) do update
           set done = true, updated_at = now()`,
        [user.id, pairs.map((p) => p[0]), pairs.map((p) => p[1])],
      );
    }
    res.json({ saved: pairs.length });
  }),
);

module.exports = router;
