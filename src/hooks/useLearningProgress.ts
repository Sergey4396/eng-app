"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/lib/supabase";

// Прогресс по шагам учебных материалов: ключ «itemId::stepId» → true (сделано).
// Гостям — localStorage, вошедшим — таблица Supabase learning_progress.
// Специальный шаг SKIP_STEP_ID означает «не изучаю — уже знаю».
const STORAGE_KEY = "eng-app:a0-learn-progress";
const TABLE = "learning_progress";

export const SKIP_STEP_ID = "__skip";

export type LearningMarks = Record<string, boolean>;

export function progressKey(itemId: string, stepId: string): string {
  return `${itemId}::${stepId}`;
}

function readLocalMarks(): LearningMarks {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return {};
    }
    const result: LearningMarks = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (value === true) {
        result[key] = true;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function writeLocalMarks(marks: LearningMarks): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
  } catch {
    // localStorage может быть недоступен — не страшно
  }
}

export function useLearningProgress() {
  const { user } = useAuth();
  const [marks, setMarks] = useState<LearningMarks>({});
  const [loaded, setLoaded] = useState(false);
  const marksRef = useRef<LearningMarks>({});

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
        .select("item_id, step_id")
        .eq("user_id", user.id)
        .eq("done", true);
      if (cancelled) {
        return;
      }
      if (error) {
        console.error("Не удалось загрузить прогресс материалов:", error.message);
        return;
      }

      const remote: LearningMarks = {};
      for (const row of (data ?? []) as Array<{ item_id: string; step_id: string }>) {
        remote[progressKey(row.item_id, row.step_id)] = true;
      }

      const merged: LearningMarks = { ...local, ...remote };
      const toPush = Object.entries(local).filter(([key]) => remote[key] === undefined);
      if (toPush.length > 0) {
        const { error: pushError } = await client.from(TABLE).upsert(
          toPush.map(([key]) => {
            const [itemId, stepId] = key.split("::");
            return {
              user_id: user.id,
              item_id: itemId,
              step_id: stepId,
              done: true,
              updated_at: new Date().toISOString(),
            };
          }),
          { onConflict: "user_id,item_id,step_id" },
        );
        if (pushError) {
          console.error("Не удалось перенести прогресс материалов в профиль:", pushError.message);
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

  const setStep = useCallback(
    (itemId: string, stepId: string, done: boolean) => {
      const key = progressKey(itemId, stepId);
      const next: LearningMarks = { ...marksRef.current };
      if (done) {
        next[key] = true;
      } else {
        delete next[key];
      }
      marksRef.current = next;
      setMarks(next);
      writeLocalMarks(next);

      if (!user || !supabase) {
        return;
      }
      const client = supabase;
      const userId = user.id;

      if (done) {
        void client
          .from(TABLE)
          .upsert(
            {
              user_id: userId,
              item_id: itemId,
              step_id: stepId,
              done: true,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,item_id,step_id" },
          )
          .then(({ error }) => {
            if (error) {
              console.error("Не удалось сохранить шаг материала:", error.message);
            }
          });
      } else {
        void client
          .from(TABLE)
          .delete()
          .eq("user_id", userId)
          .eq("item_id", itemId)
          .eq("step_id", stepId)
          .then(({ error }) => {
            if (error) {
              console.error("Не удалось снять отметку шага:", error.message);
            }
          });
      }
    },
    [user],
  );

  return { marks, loaded, setStep };
}
