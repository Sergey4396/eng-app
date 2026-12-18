"use client";

// Клавиши — маленькие статичные PNG-плитки (по ~1 КБ), поэтому обычный <img> здесь уместнее next/image.
/* eslint-disable @next/next/no-img-element */

import { keyboardLayouts, type KeyboardLayoutId } from "@/lib/keyboard";

// Координаты клавиш в исходнике заданы для полотна 960×450.
// Переводим пиксели полотна в cqw (проценты ширины контейнера),
// чтобы клавиатура целиком масштабировалась под любой размер окна.
const CANVAS_WIDTH = 960;

function cqw(px: number): string {
  return `${((px / CANVAS_WIDTH) * 100).toFixed(4)}cqw`;
}

const KEY_BORDER_RADIUS = cqw(11);

type KeyboardProps = {
  layout: KeyboardLayoutId;
  /** Состояние нажатия для каждой из 65 клавиш. */
  pressed: boolean[];
  className?: string;
};

export default function Keyboard({ layout, pressed, className }: KeyboardProps) {
  const { background, keys } = keyboardLayouts[layout];

  return (
    <div
      className={`relative w-full select-none ${className ?? ""}`}
      style={{ aspectRatio: "960 / 450", containerType: "inline-size" }}
      aria-hidden="true"
    >
      <img
        src={`/keyboard/${background}`}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-15"
      />

      {keys.map((key) => {
        const isPressed = Boolean(pressed[key.idx]);

        return (
          <div
            key={key.idx}
            className="absolute"
            style={{
              left: cqw(key.left),
              top: cqw(key.top),
              width: cqw(key.width),
              height: cqw(key.height),
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-75 ease-out"
              style={{
                transform: isPressed
                  ? `scale(${key.idx === 58 ? 0.99 : 0.97})`
                  : "scale(1)",
              }}
            >
              <img
                src={`/keyboard/${key.asset}`}
                alt=""
                draggable={false}
                className="pointer-events-none h-full w-full"
                style={{ objectFit: "fill" }}
              />

              {key.label?.type === "center" && (
                <span
                  className="pointer-events-none absolute inset-0 flex items-center justify-center font-sans text-black/80"
                  style={{ fontSize: cqw(key.label.fontSize), lineHeight: 1 }}
                >
                  {key.label.text}
                </span>
              )}

              {key.label?.type === "stack" && (
                <span
                  className="pointer-events-none absolute flex flex-col items-center font-sans text-black/80"
                  style={{
                    left: cqw(key.label.left),
                    top: cqw(key.label.top),
                    rowGap: cqw(key.label.gap),
                  }}
                >
                  {key.label.lines.map((line, lineIndex) => (
                    <span
                      key={lineIndex}
                      style={{ fontSize: cqw(line.fontSize), lineHeight: 1.05 }}
                    >
                      {line.text}
                    </span>
                  ))}
                </span>
              )}

              {/* Затемнение нажатой клавиши, как в исходном тренажёре. */}
              <span
                className="pointer-events-none absolute inset-0 bg-black transition-opacity duration-75 ease-out"
                style={{
                  borderRadius: KEY_BORDER_RADIUS,
                  opacity: isPressed ? 0.2 : 0,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
