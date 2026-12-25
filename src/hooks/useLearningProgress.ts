"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { SKIP_STEP_ID, progressKey, type LearningMarks } from "@/lib/learningMarks";
import {
  apiBulkLearning,
  apiDeleteLearning,
  apiGetLearning,
  apiPutLearning,
} from "@/lib/api";

// Прогресс по шагам учебных материалов: ключ «itemId::stepId» → true (сделано).
// Гостям — localStorage, вошедшим — профиль на сервере (learning_progress).
const STORAGE_KEY = "eng-app:a0-learn-progress";

export { SKIP_STEP_ID, progressKey };
export type { LearningMarks };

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

      if (!user) {
        return;
      }

      try {
        const { items } = await apiGetLearning();
        if (cancelled) {
          return;
        }

        const remote: LearningMarks = {};
        for (const row of items) {
          remote[progressKey(row.itemId, row.stepId)] = true;
        }

        const merged: LearningMarks = { ...local, ...remote };
        const toPush = Object.keys(local)
          .filter((key) => remote[key] === undefined)
          .map((key) => {
            const [itemId, stepId] = key.split("::");
            return { itemId, stepId };
          })
          .filter((item) => Boolean(item.itemId && item.stepId));
        if (toPush.length > 0) {
          try {
            await apiBulkLearning(toPush);
          } catch (err) {
            console.error(
              "Не удалось перенести прогресс материалов в профиль:",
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
          "Не удалось загрузить прогресс материалов:",
          err instanceof Error ? err.message : String(err),
        );
      }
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

      if (!user) {
        return;
      }

      const onError = (err: unknown) => {
        console.error(
          "Не удалось сохранить шаг материала:",
          err instanceof Error ? err.message : String(err),
        );
      };
      if (done) {
        void apiPutLearning(itemId, stepId).catch(onError);
      } else {
        void apiDeleteLearning(itemId, stepId).catch(onError);
      }
    },
    [user],
  );

  return { marks, loaded, setStep };
}
