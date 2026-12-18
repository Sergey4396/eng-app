// Типы и расчёт геометрии сцен стихов ABC (порт SpriteKit-сцен abcPoems).

// Сцены abcPoems задуманы как горизонтальные (iPhone 6/7/8 landscape: 667×375 точек).
export const POEM_STAGE_WIDTH = 667;
export const POEM_STAGE_HEIGHT = 375;
export const POEM_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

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
  vars: Record<string, string>;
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

export function computePoemLayout(
  scene: PoemScene,
  w = POEM_STAGE_WIDTH,
  h = POEM_STAGE_HEIGHT,
): Map<string, PoemLayoutNode> {
  const layout = new Map<string, PoemLayoutNode>();
  // Сначала переменные сцены (они зависят только от w/h и других переменных).
  const scope: Record<string, number> = { w, h, s: 0 };
  for (let n = 1; n <= 100; n += 1) {
    scope[`h${n}`] = (h * n) / 100;
    scope[`w${n}`] = (w * n) / 100;
  }
  for (const [name, expr] of Object.entries(scene.vars)) {
    scope[name] = evalPoemExpr(expr, scope, layout);
  }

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
): number {
  // Переменные сцены уже посчитаны при layout; пересобираем scope.
  const scope: Record<string, number> = { w, h, s: 0 };
  for (let n = 1; n <= 100; n += 1) {
    scope[`h${n}`] = (h * n) / 100;
    scope[`w${n}`] = (w * n) / 100;
  }
  for (const [name, value] of Object.entries(scene.vars)) {
    scope[name] = evalPoemExpr(value, scope, layout);
  }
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
): { left: string; top: string; width: string; height: string } {
  const left = node.absX + offset.dx - node.width / 2;
  const bottom = node.absY + offset.dy - node.height / 2;
  const top = POEM_STAGE_HEIGHT - (bottom + node.height);
  return {
    left: `${(left / POEM_STAGE_WIDTH) * 100}%`,
    top: `${(top / POEM_STAGE_HEIGHT) * 100}%`,
    width: `${(node.width / POEM_STAGE_WIDTH) * 100}%`,
    height: `${(node.height / POEM_STAGE_HEIGHT) * 100}%`,
  };
}
