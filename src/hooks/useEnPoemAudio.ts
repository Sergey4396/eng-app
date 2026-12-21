"use client";

import { useCallback, useEffect, useRef } from "react";
import { EN_POEM_AUDIO_MAP, EN_POEM_SOUND_MAP } from "@/lib/englishPoemsAssets";

export type EnPoemAudioApi = {
  playPoem: (n: number | string) => void;
  stopPoem: () => void;
  sfx: (name: string) => void;
};

/**
 * Звук для сцен «English Poems»: один «стих» (poem) и короткие эффекты (sfx).
 * stopPoem останавливает и стих, и все ещё звучащие эффекты — как longSound в исходнике.
 */
export function useEnPoemAudio(): EnPoemAudioApi {
  const poemRef = useRef<HTMLAudioElement | null>(null);
  const poemCache = useRef<Map<string, HTMLAudioElement>>(new Map());
  const sfxActive = useRef<Set<HTMLAudioElement>>(new Set());

  const stopPoem = useCallback(() => {
    const poem = poemRef.current;
    if (poem) {
      poem.pause();
      try {
        poem.currentTime = 0;
      } catch {
        // ignore
      }
    }
    poemRef.current = null;
    for (const audio of sfxActive.current) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    sfxActive.current.clear();
  }, []);

  const playPoem = useCallback((n: number | string) => {
    const url = EN_POEM_AUDIO_MAP[`${n}poem`];
    if (!url) return;
    let audio = poemCache.current.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = "auto";
      poemCache.current.set(url, audio);
    }
    const current = poemRef.current;
    if (current && current !== audio) {
      current.pause();
      try {
        current.currentTime = 0;
      } catch {
        // ignore
      }
    }
    try {
      audio.currentTime = 0;
    } catch {
      // ignore
    }
    poemRef.current = audio;
    void audio.play().catch(() => {});
  }, []);

  const sfx = useCallback((name: string) => {
    const url = EN_POEM_SOUND_MAP[name];
    if (!url) {
      return;
    }
    try {
      const audio = new Audio(url);
      audio.preload = "auto";
      sfxActive.current.add(audio);
      const cleanup = () => {
        sfxActive.current.delete(audio);
      };
      audio.addEventListener("ended", cleanup);
      audio.addEventListener("error", cleanup);
      void audio.play().catch(cleanup);
    } catch {
      // звук не критичен для работы сцены
    }
  }, []);

  useEffect(() => {
    const sfxSet = sfxActive.current;
    return () => {
      stopPoem();
      sfxSet.clear();
    };
  }, [stopPoem]);

  return { playPoem, stopPoem, sfx };
}
