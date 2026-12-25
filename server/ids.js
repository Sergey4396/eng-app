"use strict";

const { HttpError } = require("./http");

const ID_RE = /^[\w.:-]+$/;
const MAX_ID_LENGTH = 100;
const MAX_BULK_ITEMS = 5000;

function parseItemId(raw) {
  const itemId = typeof raw === "string" ? raw.trim() : "";
  if (!itemId || itemId.length > MAX_ID_LENGTH || !ID_RE.test(itemId)) {
    throw new HttpError(400, "invalid_item", "Некорректный идентификатор пункта.");
  }
  return itemId;
}

function parseStepId(raw) {
  const stepId = typeof raw === "string" ? raw.trim() : "";
  if (!stepId || stepId.length > MAX_ID_LENGTH || !ID_RE.test(stepId)) {
    throw new HttpError(400, "invalid_step", "Некорректный идентификатор шага.");
  }
  return stepId;
}

function parseConfidence(raw) {
  if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 3) {
    throw new HttpError(400, "invalid_confidence", "Отметка должна быть числом от 1 до 3.");
  }
  return raw;
}

module.exports = { parseItemId, parseStepId, parseConfidence, MAX_BULK_ITEMS };
