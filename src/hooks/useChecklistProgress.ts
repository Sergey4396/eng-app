"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";
import { isConfidence, type ChecklistMarks, type Confidence } from "@/lib/checklist";

// Гостям прогресс хранится в браузере; вошедшим — в таблице Supabase checklist_progress
// (тогда он доступен на всех устройствах).
const STORAGE_KEY = "eng-app:a0-checklist-progress";
const TABLE = "checklist_progress";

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

      if (!user || !supabase) {
        return;
      }
      const client = supabase;

      const { data, error } = await client
        .from(TABLE)
        .select("item_id, confidence")
        .eq("user_id", user.id);
      if (cancelled) {
        return;
      }
      if (error) {
        console.error("Не удалось загрузить прогресс чек-листа:", error.message);
        return;
      }

      const remote: ChecklistMarks = {};
      for (const row of (data ?? []) as Array<{ item_id: string; confidence: number }>) {
        if (isConfidence(row.confidence)) {
          remote[row.item_id] = row.confidence;
        }
      }

      // Серверные отметки главнее, а локальные (гостевые), которых ещё нет в профиле, переносим.
      const merged: ChecklistMarks = { ...local, ...remote };
      const toPush = Object.entries(local).filter(([itemId]) => remote[itemId] === undefined);
      if (toPush.length > 0) {
        const { error: pushError } = await client.from(TABLE).upsert(
          toPush.map(([itemId, confidence]) => ({
            user_id: user.id,
            item_id: itemId,
            confidence,
            updated_at: new Date().toISOString(),
          })),
          { onConflict: "user_id,item_id" },
        );
        if (pushError) {
          console.error("Не удалось перенести отметки в профиль:", pushError.message);
        }
      }
      if (cancelled) {
        return;
      }

      marksRef.current = merged;
      setMarks(merged);
      writeLocalMarks(merged);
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

      if (!user || !supabase) {
        return;
      }
      const client = supabase;
      const userId = user.id;

      if (confidence === null) {
        void client
          .from(TABLE)
          .delete()
          .eq("user_id", userId)
          .eq("item_id", itemId)
          .then(({ error }) => {
            if (error) {
              console.error("Не удалось убрать отметку:", error.message);
            }
          });
      } else {
        void client
          .from(TABLE)
          .upsert(
            {
              user_id: userId,
              item_id: itemId,
              confidence,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,item_id" },
          )
          .then(({ error }) => {
            if (error) {
              console.error("Не удалось сохранить отметку:", error.message);
            }
          });
      }
    },
    [user],
  );

  return { marks, loaded, setConfidence };
}
