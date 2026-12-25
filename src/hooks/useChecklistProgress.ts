"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import {
  apiBulkChecklist,
  apiDeleteChecklist,
  apiGetChecklist,
  apiPutChecklist,
} from "@/lib/api";
import { isConfidence, type ChecklistMarks, type Confidence } from "@/lib/checklist";

// Гостям прогресс хранится в браузере; вошедшим — в профиле на сервере (checklist_progress),
// тогда он доступен на всех устройствах.
const STORAGE_KEY = "eng-app:a0-checklist-progress";

function readLocalMarks(): ChecklistMarks {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return {};
    }
    const result: ChecklistMarks = {};
    for (const [itemId, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (isConfidence(value)) {
        result[itemId] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeLocalMarks(marks: ChecklistMarks): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
  } catch {
    // localStorage может быть недоступен — не страшно
  }
}

export function useChecklistProgress() {
  const { user } = useAuth();
  const [marks, setMarks] = useState<ChecklistMarks>({});
  const [loaded, setLoaded] = useState(false);
  const marksRef = useRef<ChecklistMarks>({});

  useEffect(() => {
    let cancelled = false;

    async function load() {
      await Promise.resolve();
      if (cancelled) {
        return;
      }

      const local = readLocalMarks();
      marksRef.current = local;
      setMarks(local);
      setLoaded(true);

      if (!user) {
        return;
      }

      try {
        const { items } = await apiGetChecklist();
        if (cancelled) {
          return;
        }

        const remote: ChecklistMarks = {};
        for (const row of items) {
          if (isConfidence(row.confidence)) {
            remote[row.itemId] = row.confidence;
          }
        }

        // Серверные отметки главнее, а локальные (гостевые), которых ещё нет в профиле, переносим.
        const merged: ChecklistMarks = { ...local, ...remote };
        const toPush = Object.entries(local)
          .filter(([itemId]) => remote[itemId] === undefined)
          .map(([itemId, confidence]) => ({ itemId, confidence }));
        if (toPush.length > 0) {
          try {
            await apiBulkChecklist(toPush);
          } catch (err) {
            console.error(
              "Не удалось перенести отметки в профиль:",
              err instanceof Error ? err.message : String(err),
            );
          }
        }
        if (cancelled) {
          return;
        }

        marksRef.current = merged;
        setMarks(merged);
        writeLocalMarks(merged);
      } catch (err) {
        console.error(
          "Не удалось загрузить прогресс чек-листа:",
          err instanceof Error ? err.message : String(err),
        );
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const setConfidence = useCallback(
    (itemId: string, confidence: Confidence | null) => {
      const next: ChecklistMarks = { ...marksRef.current };
      if (confidence === null) {
        delete next[itemId];
      } else {
        next[itemId] = confidence;
      }
      marksRef.current = next;
      setMarks(next);
      writeLocalMarks(next);

      if (!user) {
        return;
      }

      const onError = (err: unknown) => {
        console.error("Не удалось сохранить отметку:", err instanceof Error ? err.message : String(err));
      };
      if (confidence === null) {
        void apiDeleteChecklist(itemId).catch(onError);
      } else {
        void apiPutChecklist(itemId, confidence).catch(onError);
      }
    },
    [user],
  );

  return { marks, loaded, setConfidence };
}
