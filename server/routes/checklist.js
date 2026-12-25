"use strict";

const { Router } = require("express");
const { currentUser, requireAuth } = require("../auth");
const { pool } = require("../db");
const { handle, HttpError } = require("../http");
const { MAX_BULK_ITEMS, parseConfidence, parseItemId } = require("../ids");

const router = Router();

function toIso(value) {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString();
}

function mapRow(row) {
  return {
    itemId: row.item_id,
    confidence: Number(row.confidence),
    updatedAt: toIso(row.updated_at),
  };
}

router.use(requireAuth);

router.get(
  "/",
  handle(async (req, res) => {
    const user = currentUser(req);
    const result = await pool.query(
      `select item_id, confidence, updated_at
       from checklist_progress
       where user_id = $1
       order by item_id`,
      [user.id],
    );
    res.json({ items: result.rows.map(mapRow) });
  }),
);

router.put(
  "/:itemId",
  handle(async (req, res) => {
    const user = currentUser(req);
    const itemId = parseItemId(req.params.itemId);
    const confidence = parseConfidence((req.body ?? {}).confidence);
    const result = await pool.query(
      `insert into checklist_progress (user_id, item_id, confidence, updated_at)
       values ($1, $2, $3, now())
       on conflict (user_id, item_id) do update
         set confidence = excluded.confidence, updated_at = now()
       returning item_id, confidence, updated_at`,
      [user.id, itemId, confidence],
    );
    res.json({ item: mapRow(result.rows[0]) });
  }),
);

router.delete(
  "/:itemId",
  handle(async (req, res) => {
    const user = currentUser(req);
    const itemId = parseItemId(req.params.itemId);
    await pool.query("delete from checklist_progress where user_id = $1 and item_id = $2", [
      user.id,
      itemId,
    ]);
    res.status(204).end();
  }),
);

/** Массовая загрузка отметок (перенос гостевых отметок в профиль). */
router.post(
  "/bulk",
  handle(async (req, res) => {
    const user = currentUser(req);
    const rawItems = (req.body ?? {}).items;
    if (!Array.isArray(rawItems) || rawItems.length > MAX_BULK_ITEMS) {
      throw new HttpError(400, "invalid_items", "Некорректный список отметок.");
    }
    const byId = new Map();
    for (const raw of rawItems) {
      const entry = raw ?? {};
      byId.set(parseItemId(entry.itemId), parseConfidence(entry.confidence));
    }
    const itemIds = Array.from(byId.keys());
    const confidences = itemIds.map((id) => byId.get(id));
    if (itemIds.length > 0) {
      await pool.query(
        `insert into checklist_progress (user_id, item_id, confidence, updated_at)
         select $1, i.item_id, i.confidence, now()
         from unnest($2::text[], $3::smallint[]) as i(item_id, confidence)
         on conflict (user_id, item_id) do update
           set confidence = excluded.confidence, updated_at = now()`,
        [user.id, itemIds, confidences],
      );
    }
    res.json({ saved: itemIds.length });
  }),
);

module.exports = router;
