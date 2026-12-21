"use client";

import { useCallback, useEffect, useRef } from "react";
import { KIDS_AUDIO_MAP } from "@/lib/kidsAssets";

export type KidsAudioApi = {
  /** Произнести слово (озвучка словаря/теста). */
  playWord: (url: string) => void;
  /** Короткий звук по ключу из KIDS_AUDIO_MAP. */
  playSfx: (key: string, volume?: number) => void;
  stopAll: () => void;
};

/** Звук для раздела «Английский для детей»: озвучка слов и игровые эффекты. */
export function useKidsAudio(): KidsAudioApi {
  const wordRef = useRef<HTMLAudioElement | null>(null);
  const wordCache = useRef<Map<string, HTMLAudioElement>>(new Map());
  const sfxCache = useRef<Map<string, HTMLAudioElement>>(new Map());
  const sfxActive = useRef<Set<HTMLAudioElement>>(new Set());

  const stopAll = useCallback(() => {
    const word = wordRef.current;
    if (word) {
      word.pause();
      try {
        word.currentTime = 0;
      } catch {
        // ignore
      }
    }
    wordRef.current = null;
    for (const audio of Array.from(sfxActive.current)) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    sfxActive.current.clear();
  }, []);

  const playWord = useCallback((url: string) => {
    if (!url) return;
    let audio = wordCache.current.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = "auto";
      wordCache.current.set(url, audio);
    }
    const current = wordRef.current;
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
    wordRef.current = audio;
    void audio.play().catch(() => {});
  }, []);

  const playSfx = useCallback((key: string, volume = 1) => {
    const url = KIDS_AUDIO_MAP[key];
    if (!url) return;
    try {
      let base = sfxCache.current.get(url);
      if (!base) {
        base = new Audio(url);
        base.preload = "auto";
        sfxCache.current.set(url, base);
      }
      const audio = base.cloneNode(true) as HTMLAudioElement;
      audio.volume = Math.max(0, Math.min(1, volume));
      sfxActive.current.add(audio);
      const cleanup = () => {
        sfxActive.current.delete(audio);
      };
      audio.addEventListener("ended", cleanup);
      audio.addEventListener("error", cleanup);
      void audio.play().catch(cleanup);
    } catch {
      // звук не критичен
    }
  }, []);

  useEffect(() => {
    const wordMap = wordCache.current;
    const sfxMap = sfxCache.current;
    return () => {
      stopAll();
      wordMap.clear();
      sfxMap.clear();
    };
  }, [stopAll]);

  return { playWord, playSfx, stopAll };
}
