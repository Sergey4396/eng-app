// Движок портретных сцен «English Poems» (порт SpriteKit-сцен из iOS-приложения english Poems).
// Сцены описываются императивно: узлы, таймеры, анимации кадров и обработчики касаний.
// Координаты — как в SpriteKit: начало в левом нижнем углу сцены, y направлена вверх.

import { EN_POEM_IMAGE_MAP } from "@/lib/englishPoemsAssets";
import { EN_POEM_FRAMES } from "@/lib/englishPoemsFrames";

export type StageProfile = { w: number; h: number; s: 0 | 1 | 2 };

/** Три профиля экрана из исходного приложения: iPhone 8, iPhone X, iPad. */
export const EN_POEM_STAGES: Record<0 | 1 | 2, StageProfile> = {
  0: { w: 375, h: 667, s: 0 },
  1: { w: 375, h: 812, s: 1 },
  2: { w: 768, h: 1024, s: 2 },
};

export function pickEnPoemStage(viewportW: number, viewportH: number): StageProfile {
  const coarse =
    typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
  if (!coarse) {
    // На десктопе — «телефонная» сцена 375×667 в рамке.
    return EN_POEM_STAGES[0];
  }
  // На тач-устройствах профиль выбирается по соотношению высота/ширина
  // (как в исходном приложении: iPhone 8 375×667, iPhone X 375×812, iPad 768×1024).
  const aspect = Math.max(1, viewportH) / Math.max(1, viewportW);
  if (aspect >= 2.03) {
    return EN_POEM_STAGES[1];
  }
  if (aspect >= 1.6) {
    return EN_POEM_STAGES[0];
  }
  return EN_POEM_STAGES[2];
}

export function enPoemImageUrl(name: string): string | undefined {
  return EN_POEM_IMAGE_MAP[name];
}

const UI_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#00ff00",
  blue: "#0000ff",
  yellow: "#ffff00",
  orange: "#ff8000",
  purple: "#9933cc",
  brown: "#996633",
  magenta: "#ff00ff",
  cyan: "#00ffff",
  gray: "#808080",
  darkgray: "#555555",
  lightgray: "#aaaaaa",
  clear: "transparent",
};

/** UIColor-имена из Swift → CSS-цвета. */
export function uiColor(name: string): string {
  return UI_COLORS[name.toLowerCase()] ?? name;
}

export type Pt = { x: number; y: number };

export type EnPoemIO = {
  sfx: (name: string) => void;
  poem: (n: number | string) => void;
  stopPoem: () => void;
  onReady: () => void;
};

type Ease = "linear" | "easeIn" | "easeOut" | "easeInOut";

function applyEase(ease: Ease, k: number): number {
  if (ease === "easeIn") return k * k;
  if (ease === "easeOut") return 1 - (1 - k) * (1 - k);
  if (ease === "easeInOut") return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
  return k;
}

export type AnimHandle = {
  cancel: () => void;
};

type ActiveAnim = {
  step: (dt: number) => boolean;
  cancelled?: boolean;
};

type BaseOpts = {
  x?: number;
  y?: number;
  z?: number;
  parent?: EnNode;
  hidden?: boolean;
  alpha?: number;
  rot?: number;
  flipX?: boolean;
};

export type ImgOpts = BaseOpts & { w: number; h: number };
export type RectOpts = BaseOpts & { w: number; h: number; color?: string };
export type LabelOpts = BaseOpts & {
  fontSize: number;
  color?: string;
  font?: "marker" | "chalk";
  /** Горизонтальное выравнивание как у SKLabelNode (по умолчанию по центру). */
  align?: "center" | "left" | "right";
};

const PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export class EnNode {
  readonly id: string;
  readonly kind: "img" | "rect" | "label";
  readonly el: HTMLElement;
  readonly imgEl: HTMLImageElement | null = null;
  readonly runtime: EnPoemRuntime;
  readonly order: number;

  /** Базовые размеры в единицах сцены (без масштаба). */
  w: number;
  h: number;
  /** Позиция относительно родителя (центр узла). */
  relX: number;
  relY: number;
  z: number;
  sx = 1;
  sy = 1;
  rot = 0;
  alpha = 1;
  visible = true;
  parent: EnNode | null;
  attached: boolean;
  /** Для подписей: базовый размер шрифта (f[...]) и множитель ширины сцены. */
  fontSize = 0;
  fitValue = 1;
  fitKey = "";

  constructor(
    runtime: EnPoemRuntime,
    id: string,
    kind: "img" | "rect" | "label",
    el: HTMLElement,
    opts: BaseOpts,
    w: number,
    h: number,
    order: number,
  ) {
    this.runtime = runtime;
    this.id = id;
    this.kind = kind;
    this.el = el;
    this.w = w;
    this.h = h;
    this.order = order;
    this.parent = opts.parent ?? runtime.root;
    this.attached = !opts.hidden;
    this.relX = opts.x ?? 0;
    this.relY = opts.y ?? 0;
    this.z = opts.z ?? 0;
    this.alpha = opts.alpha ?? 1;
    this.rot = opts.rot ?? 0;
    if (opts.flipX) {
      this.sx = -1;
    }
    if (kind === "img") {
      this.imgEl = el as HTMLImageElement;
    }
    el.dataset.node = id;
    el.style.display = "none";
    runtime.host.appendChild(el);
  }

  // ---------- Геометрия ----------

  private parentAbs(): { x: number; y: number; z: number } {
    let x = 0;
    let y = 0;
    let z = 0;
    let p = this.parent;
    let guard = 0;
    while (p && p !== this.runtime.root && guard < 32) {
      x += p.relX;
      y += p.relY;
      z += p.z;
      p = p.parent;
      guard += 1;
    }
    return { x, y, z };
  }

  /** Абсолютная позиция центра в координатах сцены. */
  get absX(): number {
    return this.parentAbs().x + this.relX;
  }
  get absY(): number {
    return this.parentAbs().y + this.relY;
  }
  get absZ(): number {
    return this.parentAbs().z + this.z;
  }
  /** Псевдонимы как у SKSpriteNode.frame. */
  get x(): number {
    return this.absX;
  }
  get y(): number {
    return this.absY;
  }
  get width(): number {
    return this.w * Math.abs(this.sx);
  }
  get height(): number {
    return this.h * Math.abs(this.sy);
  }
  get midX(): number {
    return this.absX;
  }
  get midY(): number {
    return this.absY;
  }
  get xScale(): number {
    return this.sx;
  }
  set xScale(v: number) {
    this.sx = v;
    this.runtime.touch(this);
  }
  get yScale(): number {
    return this.sy;
  }
  set yScale(v: number) {
    this.sy = v;
    this.runtime.touch(this);
  }
  /** Прикреплён ли узел к сцене (аналог parent != nil). */
  get isAttached(): boolean {
    if (!this.attached) {
      return false;
    }
    let p = this.parent;
    let guard = 0;
    while (p && p !== this.runtime.root && guard < 32) {
      if (!p.attached) {
        return false;
      }
      p = p.parent;
      guard += 1;
    }
    return true;
  }

  // ---------- Управление ----------

  attach(): void {
    if (this.parent === null) {
      this.parent = this.runtime.root;
    }
    this.attached = true;
    this.runtime.touchTree(this);
  }

  /** Добавить к сцене (аналог addChild(self)). */
  addTo(parent?: EnNode | null): void {
    if (parent) {
      this.parent = parent;
    } else if (this.parent === null) {
      this.parent = this.runtime.root;
    }
    this.attached = true;
    this.runtime.touchTree(this);
  }

  /** Убрать из сцены (аналог removeFromParent). */
  detach(): void {
    this.attached = false;
    this.runtime.touchTree(this);
  }

  setPos(x: number, y: number): this {
    this.relX = x;
    this.relY = y;
    this.runtime.touchTree(this);
    return this;
  }

  moveTo(x: number, y: number, duration: number, ease: Ease = "linear"): AnimHandle {
    const x0 = this.relX;
    const y0 = this.relY;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.relX = x0 + (x - x0) * k;
        this.relY = y0 + (y - y0) * k;
      },
      ease,
    );
  }

  moveBy(dx: number, dy: number, duration: number, ease: Ease = "linear"): AnimHandle {
    const x0 = this.relX;
    const y0 = this.relY;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.relX = x0 + dx * k;
        this.relY = y0 + dy * k;
      },
      ease,
    );
  }

  scaleTo(s: number, duration: number, ease: Ease = "linear"): AnimHandle {
    const sx0 = this.sx;
    const sy0 = this.sy;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.sx = sx0 + (s - sx0) * k;
        this.sy = sy0 + (s - sy0) * k;
      },
      ease,
    );
  }

  rotateBy(radians: number, duration: number): AnimHandle {
    const r0 = this.rot;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.rot = r0 + radians * k;
      },
      "linear",
    );
  }

  rotateTo(radians: number, duration: number, ease: Ease = "linear"): AnimHandle {
    const r0 = this.rot;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.rot = r0 + (radians - r0) * k;
      },
      ease,
    );
  }

  fade(to: number, duration: number): AnimHandle {
    const a0 = this.alpha;
    return this.runtime.tween(
      this,
      duration,
      (k) => {
        this.alpha = a0 + (to - a0) * k;
      },
      "linear",
    );
  }

  setAlpha(a: number): this {
    this.alpha = a;
    this.runtime.touch(this);
    return this;
  }

  setZ(z: number): this {
    this.z = z;
    this.runtime.touchTree(this);
    return this;
  }

  setScale(sx: number, sy: number = sx): this {
    this.sx = sx;
    this.sy = sy;
    this.runtime.touch(this);
    return this;
  }

  setRot(rad: number): this {
    this.rot = rad;
    this.runtime.touch(this);
    return this;
  }

  setText(text: string): this {
    this.el.textContent = text;
    this.runtime.touchTree(this);
    return this;
  }

  setTexture(name: string): this {
    if (!this.imgEl) {
      return this;
    }
    const url = enPoemImageUrl(name);
    if (!url) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[english-poems] нет картинки «${name}»`);
      }
      return this;
    }
    if (this.imgEl.getAttribute("src") !== url) {
      this.imgEl.src = url;
    }
    return this;
  }

  /** Покадровая анимация (SKAction.animate). */
  animate(
    images: string[],
    timePerFrame: number,
    opts?: { repeat?: number; onDone?: () => void },
  ): AnimHandle {
    return this.runtime.animate(this, images, timePerFrame, opts);
  }

  /** Полностью удалить узел (для динамически созданных объектов). */
  destroy(): void {
    this.attached = false;
    this.runtime.removeNode(this);
    this.el.remove();
  }

  /** Событие через N секунд (с отменой при рестарте сцены). */
  after(seconds: number, fn: () => void): AnimHandle {
    return this.runtime.after(seconds, fn);
  }

  /** Проверка попадания точки (в координатах сцены) в рамку узла. */
  contains(px: number, py: number): boolean {
    if (!this.isAttached) {
      return false;
    }
    let w = this.w * Math.abs(this.sx);
    let h = this.h * Math.abs(this.sy);
    if (this.kind === "label") {
      const fit = this.fitValue;
      w = this.el.offsetWidth * fit * Math.abs(this.sx);
      h = this.el.offsetHeight * fit * Math.abs(this.sy);
    }
    const dx = px - this.absX;
    const dy = py - this.absY;
    const c = Math.cos(this.rot);
    const s = Math.sin(this.rot);
    const lx = dx * c + dy * s;
    const ly = -dx * s + dy * c;
    return Math.abs(lx) <= w / 2 && Math.abs(ly) <= h / 2;
  }

  /** Точка сцены в локальных координатах узла — для рисования/перетаскивания. */
  toLocal(px: number, py: number): Pt {
    const dx = px - this.absX;
    const dy = py - this.absY;
    const c = Math.cos(this.rot);
    const s = Math.sin(this.rot);
    return { x: dx * c + dy * s, y: -dx * s + dy * c };
  }
}

export class EnPoemRuntime {
  readonly host: HTMLElement;
  readonly stage: StageProfile;
  readonly w: number;
  readonly h: number;
  readonly s: 0 | 1 | 2;
  readonly root: EnNode;
  readonly io: EnPoemIO;
  readonly nodes = new Map<string, EnNode>();

  private order = 0;
  private timers = new Set<number>();
  private intervals = new Set<number>();
  private anims = new Set<ActiveAnim>();
  private dirty = new Set<EnNode>();
  private raf = 0;
  private lastTime = 0;
  private elapsed = 0;
  private destroyed = false;
  private readySent = false;
  private downHandler: ((p: Pt) => void) | null = null;
  private moveHandler: ((p: Pt) => void) | null = null;
  private upHandler: ((p: Pt) => void) | null = null;
  private docListeners: Array<() => void> = [];

  constructor(host: HTMLElement, stage: StageProfile, io: EnPoemIO) {
    this.host = host;
    this.stage = stage;
    this.w = stage.w;
    this.h = stage.h;
    this.s = stage.s;
    this.io = io;
    // Виртуальный корневой узел сцены.
    this.root = Object.create(null) as EnNode;
    Object.assign(this.root, {
      id: "__root__",
      attached: true,
      parent: null,
      relX: 0,
      relY: 0,
      z: 0,
      isAttached: true,
    });
    host.style.position = "relative";
    host.style.overflow = "hidden";
    host.style.touchAction = "none";
    host.style.userSelect = "none";
    host.style.webkitUserSelect = "none";
    this.lastTime = performance.now();
    const loop = (now: number) => {
      if (this.destroyed) return;
      // В фоновой вкладке requestAnimationFrame замедляется, поэтому ограничиваем
      // шаг только очень большими паузами (сцена догоняет реальное время, как таймеры).
      const dt = Math.min(1, Math.max(0, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.elapsed += dt;
      for (const anim of Array.from(this.anims)) {
        if (anim.cancelled) {
          this.anims.delete(anim);
          continue;
        }
        let alive = false;
        try {
          alive = anim.step(dt);
        } catch (err) {
          console.error(err);
        }
        if (!alive) {
          this.anims.delete(anim);
        }
      }
      this.flushDirty();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  // ---------- Создание узлов ----------

  private nextOrder(): number {
    this.order += 1;
    return this.order;
  }

  img(id: string, image: string, opts: ImgOpts): EnNode {
    const el = document.createElement("img");
    el.className = "en-poem-node en-poem-img";
    el.draggable = false;
    el.alt = "";
    el.style.width = `${opts.w}px`;
    el.style.height = `${opts.h}px`;
    el.addEventListener("load", () => this.markReady());
    el.addEventListener("error", () => this.markReady());
    const url = enPoemImageUrl(image);
    if (!url) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[english-poems] нет картинки «${image}» (узел ${id})`);
      }
      el.src = PLACEHOLDER;
    } else {
      el.src = url;
    }
    const node = new EnNode(this, id, "img", el, opts, opts.w, opts.h, this.nextOrder());
    this.nodes.set(id, node);
    this.preloadCount += 1;
    this.touchTree(node);
    return node;
  }

  private preloadCount = 0;

  private markReady(): void {
    if (this.readySent) return;
    this.readySent = true;
    this.io.onReady();
  }

  rect(id: string, color: string, opts: RectOpts): EnNode {
    const el = document.createElement("div");
    el.className = "en-poem-node en-poem-rect";
    el.style.width = `${opts.w}px`;
    el.style.height = `${opts.h}px`;
    el.style.backgroundColor = uiColor(color ?? "transparent");
    const node = new EnNode(this, id, "rect", el, opts, opts.w, opts.h, this.nextOrder());
    this.nodes.set(id, node);
    this.touchTree(node);
    return node;
  }

  label(id: string, text: string, opts: LabelOpts): EnNode {
    const el = document.createElement("div");
    el.className = "en-poem-node en-poem-label";
    const px = (opts.fontSize * this.w) / 320;
    el.textContent = text;
    el.style.fontSize = `${px}px`;
    el.style.color = uiColor(opts.color ?? "black");
    el.style.fontFamily =
      opts.font === "chalk"
        ? '"Chalkduster", "Chalkboard SE", "Comic Sans MS", cursive'
        : '"Marker Felt", "Chalkboard SE", "Comic Sans MS", "Segoe Print", cursive';
    if (opts.align === "left") {
      el.style.textAlign = "left";
    } else if (opts.align === "right") {
      el.style.textAlign = "right";
    }
    // В SpriteKit y подписи — это базовая линия; переводим в центр текстового блока.
    const y = (opts.y ?? 0) + px * 0.36;
    const node = new EnNode(
      this,
      id,
      "label",
      el,
      { ...opts, y },
      0,
      0,
      this.nextOrder(),
    );
    node.fontSize = px;
    this.nodes.set(id, node);
    this.touchTree(node);
    return node;
  }

  /** Динамически созданный спрайт (не попадает в именованный реестр узлов). */
  spawnImg(image: string, opts: ImgOpts): EnNode {
    return this.img(`__dyn_${this.nextOrder()}`, image, opts);
  }

  /** Динамически созданная подпись. */
  spawnLabel(text: string, opts: LabelOpts): EnNode {
    return this.label(`__dyn_${this.nextOrder()}`, text, opts);
  }

  removeNode(node: EnNode): void {
    this.nodes.delete(node.id);
    this.dirty.delete(node);
  }

  // ---------- Звук / предзагрузка ----------

  preload(images: string[]): void {
    for (const name of images) {
      const url = enPoemImageUrl(name);
      if (!url || this.preloaded.has(url)) continue;
      this.preloaded.add(url);
      const img = new Image();
      img.src = url;
    }
  }
  private preloaded = new Set<string>();

  sfx(name: string): void {
    this.io.sfx(name);
  }

  poem(n: number | string): void {
    this.io.poem(n);
  }

  stopPoem(): void {
    this.io.stopPoem();
  }

  // ---------- Время ----------

  /** setTimeout с отменой при stopAll/уничтожении сцены. */
  after(seconds: number, fn: () => void): AnimHandle {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      if (!this.destroyed) {
        try {
          fn();
        } catch (err) {
          console.error(err);
        }
      }
    }, Math.max(0, seconds * 1000));
    this.timers.add(id);
    return {
      cancel: () => {
        window.clearTimeout(id);
        this.timers.delete(id);
      },
    };
  }

  /** setInterval с отменой при stopAll. */
  every(seconds: number, fn: () => void): AnimHandle {
    const id = window.setInterval(() => {
      if (!this.destroyed) {
        try {
          fn();
        } catch (err) {
          console.error(err);
        }
      }
    }, Math.max(0.01, seconds) * 1000);
    this.intervals.add(id);
    return {
      cancel: () => {
        window.clearInterval(id);
        this.intervals.delete(id);
      },
    };
  }

  /** Покадровый колбэк (аналог update(_:) в SKScene). */
  tick(fn: (dt: number, time: number) => void): AnimHandle {
    const anim: ActiveAnim = {
      step: (dt) => {
        fn(dt, this.elapsed);
        return true;
      },
    };
    this.anims.add(anim);
    return {
      cancel: () => {
        anim.cancelled = true;
        this.anims.delete(anim);
      },
    };
  }

  tween(node: EnNode, duration: number, apply: (k: number) => void, ease: Ease = "linear"): AnimHandle {
    if (duration <= 0) {
      apply(1);
      this.touchTree(node);
      return { cancel: () => {} };
    }
    let t = 0;
    const anim: ActiveAnim = {
      step: (dt) => {
        t += dt;
        const k = Math.min(1, t / duration);
        apply(applyEase(ease, k));
        this.touchTree(node);
        return k < 1;
      },
    };
    this.anims.add(anim);
    return {
      cancel: () => {
        anim.cancelled = true;
        this.anims.delete(anim);
      },
    };
  }

  /** Покадровая анимация текстуры. */
  animate(
    node: EnNode,
    images: string[],
    timePerFrame: number,
    opts?: { repeat?: number; onDone?: () => void },
  ): AnimHandle {
    if (images.length === 0) {
      opts?.onDone?.();
      return { cancel: () => {} };
    }
    const repeat = opts?.repeat ?? 1;
    const tpf = Math.max(0.01, timePerFrame);
    let t = 0;
    let lastIdx = -1;
    const apply = () => {
      // По завершении последнего повтора остаёмся на последнем кадре (как SKAction.animate),
      // а не зацикливаемся обратно на первый.
      const idx =
        Number.isFinite(repeat) && t >= images.length * tpf * repeat
          ? images.length - 1
          : Math.floor(t / tpf) % images.length;
      if (idx !== lastIdx) {
        lastIdx = idx;
        node.setTexture(images[idx]);
      }
    };
    apply();
    const anim: ActiveAnim = {
      step: (dt) => {
        t += dt;
        apply();
        if (Number.isFinite(repeat) && t >= images.length * tpf * repeat) {
          opts?.onDone?.();
          return false;
        }
        return true;
      },
    };
    this.anims.add(anim);
    return {
      cancel: () => {
        anim.cancelled = true;
        this.anims.delete(anim);
      },
    };
  }

  /** Останавливает все таймеры и анимации (но не обработчики ввода). */
  stopAll(): void {
    for (const id of this.timers) window.clearTimeout(id);
    this.timers.clear();
    for (const id of this.intervals) window.clearInterval(id);
    this.intervals.clear();
    for (const anim of this.anims) anim.cancelled = true;
    this.anims.clear();
  }

  // ---------- Ввод ----------

  onDown(fn: ((p: Pt) => void) | null): void {
    this.downHandler = fn;
  }
  onMove(fn: ((p: Pt) => void) | null): void {
    this.moveHandler = fn;
  }
  onUp(fn: ((p: Pt) => void) | null): void {
    this.upHandler = fn;
  }

  pointerDown(p: Pt): void {
    try {
      this.downHandler?.(p);
    } catch (err) {
      console.error(err);
    }
  }
  pointerMove(p: Pt): void {
    try {
      this.moveHandler?.(p);
    } catch (err) {
      console.error(err);
    }
  }
  pointerUp(p: Pt): void {
    try {
      this.upHandler?.(p);
    } catch (err) {
      console.error(err);
    }
  }

  // ---------- Отрисовка ----------

  touch(node: EnNode): void {
    this.dirty.add(node);
  }

  touchTree(node: EnNode): void {
    this.dirty.add(node);
    for (const child of this.childrenOf(node)) {
      this.touchTree(child);
    }
  }

  private childrenOf(node: EnNode): EnNode[] {
    const out: EnNode[] = [];
    for (const n of this.nodes.values()) {
      if (n.parent === node) out.push(n);
    }
    return out;
  }

  private flushDirty(): void {
    if (this.dirty.size === 0) return;
    const nodes = Array.from(this.dirty);
    this.dirty.clear();
    for (const n of nodes) {
      this.renderNode(n);
    }
  }

  private renderNode(n: EnNode): void {
    if (!n.isAttached || !n.visible) {
      n.el.style.display = "none";
      return;
    }
    const x = n.absX;
    const y = n.absY;
    const z = n.absZ;
    n.el.style.display = "";
    n.el.style.left = `${x}px`;
    n.el.style.top = `${this.h - y}px`;
    n.el.style.zIndex = `${Math.round(z * 100) + n.order}`;
    n.el.style.opacity = `${n.alpha}`;
    let fit = 1;
    if (n.kind === "label") {
      // Длинные подписи в исходнике могли вылезать за край экрана — на сайте
      // аккуратно ужимаем их по ширине сцены.
      const text = n.el.textContent ?? "";
      const key = `${text}|${n.fontSize}`;
      if (key !== n.fitKey) {
        n.fitKey = key;
        const width = n.el.scrollWidth;
        n.fitValue = width > this.w * 0.94 ? (this.w * 0.94) / width : 1;
      }
      fit = n.fitValue;
    }
    const deg = ((-n.rot * 180) / Math.PI).toFixed(2);
    n.el.style.transform = `translate(-50%, -50%) rotate(${deg}deg) scale(${n.sx * fit}, ${n.sy * fit})`;
  }

  /** Принудительно перерисовать всё (после синхронных изменений). */
  flush(): void {
    for (const n of this.nodes.values()) this.dirty.add(n);
    this.flushDirty();
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.stopAll();
    for (const off of this.docListeners) off();
    this.docListeners = [];
    this.io.stopPoem();
    this.host.innerHTML = "";
    this.nodes.clear();
  }
}

export type EnPoemSceneBuild = {
  b: EnPoemRuntime;
};

export type EnPoemSceneDef = {
  /** Идентификатор сцены (совпадает с хэшем и кнопкой на хабе). */
  id: string;
  /** Название сцены для интерфейса. */
  title: string;
  /** Русская подпись для хаба. */
  titleRu: string;
  titleEn: string;
  /** Ключ сцены в EN_POEM_FRAMES — для автопредзагрузки кадров. */
  framesKey?: string;
  build: (b: EnPoemRuntime) => void;
};

/** Достаёт массив кадров из сгенерированной таблицы. */
export function sceneFrames(sceneKey: string, key: string): string[] {
  // Импорт здесь, чтобы не было цикла при инициализации модулей.
  const table = EN_POEM_FRAMES[sceneKey] as Record<string, string[] | string[][]> | undefined;
  const value = table?.[key];
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value as string[];
  }
  return [];
}


