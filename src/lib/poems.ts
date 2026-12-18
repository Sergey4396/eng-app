// Типы и расчёт геометрии сцен стихов ABC (порт SpriteKit-сцен abcPoems).

/** Логический размер сцены на десктопе (16:9-вариант исходного приложения, s = 0). */
export const POEM_STAGE_WIDTH = 667;
export const POEM_STAGE_HEIGHT = 375;
export const POEM_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/**
 * Доля ширины картинки стиха, которую занимает отступ слева до первой буквы текста
 * (измерено по альфа-каналу кадров poem-* в ассетах). Нужна, чтобы на мобильных
 * не сдвигать большую букву вправо на текст стиха.
 */
export const POEM_TEXT_LEFT: Record<string, number> = {
  A: 0.033, B: 0.02, C: 0.007, D: 0.043, E: 0.02, F: 0.003, G: 0.037, H: 0.067,
  I: 0.05, J: 0.037, K: 0.047, L: 0.057, M: 0.037, N: 0.05, O: 0.043, P: 0.063,
  Q: 0.027, R: 0.033, S: 0.03, T: 0.05, U: 0.033, V: 0.03, W: 0.037, X: 0.06,
  Y: 0.063, Z: 0.05,
};

/**
 * Вариант адаптации сцены из adaptToDifferentScreens в исходном приложении:
 * 0 — iPhone 6/7/8 (16:9), 1 — iPhone X и новее (≈19.5:9), 2 — iPad (4:3).
 */
export type PoemScaleIndex = 0 | 1 | 2;

/** Подбирает вариант адаптации по соотношению сторон экрана. */
export function pickPoemScaleIndex(aspect: number): PoemScaleIndex {
  if (aspect < 1.56) {
    return 2;
  }
  if (aspect < 1.96) {
    return 0;
  }
  return 1;
}

export type PoemSceneNode = {
  id: string;
  image: string | null;
  width?: string | null;
  height?: string | null;
  x?: string | null;
  y?: string | null;
  z?: number;
  parent?: string | null;
  sizeFrom?: string;
  posFrom?: string;
};

export type PoemAnimOp =
  | { type: "animate"; node?: string; frames: string[]; timePerFrame: string }
  | { type: "toggleAnimate"; node?: string; frameSets: string[][]; timePerFrame: string }
  | { type: "setTexture"; node: string; image: string }
  | { type: "hidden"; node: string; value: boolean }
  | { type: "sound"; name: string }
  | { type: "moveTo"; axis: "x" | "y"; value: string; duration: string }
  | { type: "wait"; duration: string }
  | { type: "call"; anim: string }
  | { type: "ops"; ops: PoemAnimOp[] }
  | { type: "sequence"; target?: string; items: PoemAnimOp[] }
  | { type: "repeat"; target?: string; action: PoemAnimOp; count: number }
  | { type: "runAction"; target?: string; action: PoemAnimOp };

export type PoemTouchEntry = {
  hit: string;
  space?: string | null;
  guard?: string;
  cooldown?: { slot: number; seconds: number };
  kind: "restart" | "anim";
  /** Одно нажатие может запускать несколько анимаций (например, тучка + капли). */
  anims?: string[];
};

export type PoemScene = {
  letter: string;
  nodes: PoemSceneNode[];
  /** Переменные сцены: [значение для s=0, для s=1, для s=2]. */
  vars: Record<string, string[]>;
  anims: Record<string, { ops: PoemAnimOp[] }>;
  showPoem: { ops: PoemAnimOp[] };
  restart: { sound: string; soundDelay: number; lock: number };
  touches: PoemTouchEntry[];
  imageUrls: Record<string, string>;
  soundUrls: Record<string, string>;
  poemSoundUrl: string;
};

export type PoemLayoutNode = {
  def: PoemSceneNode;
  width: number;
  height: number;
  /** Позиция относительно родителя (или сцены, если родителя нет). */
  relX: number;
  relY: number;
  /** Центр в координатах сцены (начало координат — левый нижний угол, как в SpriteKit). */
  absX: number;
  absY: number;
  /** Итоговый z с учётом zPosition родителей. */
  z: number;
};

/** "40/60" -> 40/60 секунды на кадр; "0.1" -> 0.1. */
export function parseTimeValue(value: string | number): number {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }
  const text = String(value).trim();
  if (text.includes("/")) {
    const [a, b] = text.split("/").map((part) => Number(part.trim()));
    if (Number.isFinite(a) && Number.isFinite(b) && b !== 0) {
      return a / b;
    }
  }
  const n = Number(text);
  return Number.isFinite(n) ? n : 0;
}

function evalPoemExpr(
  expr: string,
  scope: Record<string, number>,
  layout: Map<string, PoemLayoutNode>,
): number {
  let js = expr.trim();
  js = js.replace(/([A-Za-z_]\w*)\.frame\.width/g, (_match, id: string) => {
    const node = layout.get(id);
    return node ? `(${node.width})` : "(0)";
  });
  js = js.replace(/([A-Za-z_]\w*)\.frame\.height/g, (_match, id: string) => {
    const node = layout.get(id);
    return node ? `(${node.height})` : "(0)";
  });
  // h[85] -> h * 0.85, w[140] -> w * 1.4
  js = js.replace(/\b([hw])\[(\d+(?:\.\d+)?)\]/g, (_match, wh: string, num: string) => {
    return `(${wh} * ${Number(num) / 100})`;
  });

  try {
    const keys = Object.keys(scope);
    // Выражения взяты из наших же извлечённых данных сцены.
    const fn = new Function(...keys, `"use strict"; return (${js});`);
    const value = fn(...keys.map((key) => scope[key]));
    return typeof value === "number" && Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

function createScope(
  w: number,
  h: number,
  scene: PoemScene,
  layout: Map<string, PoemLayoutNode>,
  scaleIndex: PoemScaleIndex,
): Record<string, number> {
  const scope: Record<string, number> = { w, h, s: scaleIndex };
  for (let n = 1; n <= 100; n += 1) {
    scope[`h${n}`] = (h * n) / 100;
    scope[`w${n}`] = (w * n) / 100;
  }
  for (const [name, values] of Object.entries(scene.vars)) {
    const expr = values[scaleIndex] ?? values[0];
    scope[name] = evalPoemExpr(expr, scope, layout);
  }
  return scope;
}

/**
 * Считает геометрию сцены для экрана w×h и варианта адаптации scaleIndex.
 * Все позиции/размеры в исходнике заданы формулами от w/h и переменных сцены,
 * поэтому один и тот же код работает и для 667×375, и для 844×390, и для iPad.
 */
export function computePoemLayout(
  scene: PoemScene,
  w = POEM_STAGE_WIDTH,
  h = POEM_STAGE_HEIGHT,
  scaleIndex: PoemScaleIndex = 0,
): Map<string, PoemLayoutNode> {
  const layout = new Map<string, PoemLayoutNode>();
  const scope = createScope(w, h, scene, layout, scaleIndex);

  for (const def of scene.nodes) {
    const width = def.sizeFrom
      ? (layout.get(def.sizeFrom)?.width ?? 0)
      : def.width
        ? evalPoemExpr(def.width, scope, layout)
        : 0;
    const height = def.sizeFrom
      ? (layout.get(def.sizeFrom)?.height ?? 0)
      : def.height
        ? evalPoemExpr(def.height, scope, layout)
        : 0;

    let relX = 0;
    let relY = 0;
    if (def.posFrom) {
      const other = layout.get(def.posFrom);
      relX = other?.relX ?? 0;
      relY = other?.relY ?? 0;
    } else {
      relX = def.x ? evalPoemExpr(def.x, scope, layout) : 0;
      relY = def.y ? evalPoemExpr(def.y, scope, layout) : 0;
    }

    const parent = def.parent ? layout.get(def.parent) : undefined;
    const ownZ = def.z ?? 0;
    layout.set(def.id, {
      def,
      width,
      height,
      relX,
      relY,
      absX: parent ? parent.absX + relX : relX,
      absY: parent ? parent.absY + relY : relY,
      // В SpriteKit zPosition ребёнка отсчитывается от zPosition родителя
      // (звёздочки Клары: 3 + 2.5 = 5.5 — выше девочки; тучка с каплями: 3 + 3 = 6).
      z: parent ? parent.z + ownZ : ownZ,
    });
  }

  return layout;
}

/** Вычисляет выражение сцены (например, цель moveTo) в координатах сцены. */
export function evalPoemSceneExpr(
  scene: PoemScene,
  layout: Map<string, PoemLayoutNode>,
  expr: string,
  w = POEM_STAGE_WIDTH,
  h = POEM_STAGE_HEIGHT,
  scaleIndex: PoemScaleIndex = 0,
): number {
  const scope = createScope(w, h, scene, layout, scaleIndex);
  return evalPoemExpr(expr, scope, layout);
}

/** Точка (x, y) в координатах сцены попадает в рамку узла hitId. */
export function hitTest(
  layout: Map<string, PoemLayoutNode>,
  hitId: string,
  spaceId: string | null,
  x: number,
  y: number,
): boolean {
  const node = layout.get(hitId);
  if (!node) {
    return false;
  }
  if (spaceId) {
    const space = layout.get(spaceId);
    if (!space) {
      return false;
    }
    const localX = x - space.absX;
    const localY = y - space.absY;
    return (
      Math.abs(localX - node.relX) <= node.width / 2 &&
      Math.abs(localY - node.relY) <= node.height / 2
    );
  }
  return (
    Math.abs(x - node.absX) <= node.width / 2 &&
    Math.abs(y - node.absY) <= node.height / 2
  );
}

/** CSS-координаты (в процентах сцены) для узла с учётом смещения от moveTo. */
export function poemNodeStyle(
  node: PoemLayoutNode,
  offset: { dx: number; dy: number },
  w = POEM_STAGE_WIDTH,
  h = POEM_STAGE_HEIGHT,
): { left: string; top: string; width: string; height: string } {
  const left = node.absX + offset.dx - node.width / 2;
  const bottom = node.absY + offset.dy - node.height / 2;
  const top = h - (bottom + node.height);
  return {
    left: `${(left / w) * 100}%`,
    top: `${(top / h) * 100}%`,
    width: `${(node.width / w) * 100}%`,
    height: `${(node.height / h) * 100}%`,
  };
}
