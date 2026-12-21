// Сцены 0–8 портретных «English Poems»: Apple, Ball (ворота), Bed, Clock, Door, Cheese, Cat, Book, Mouse.
// Порт SpriteKit-сцен из iOS-приложения english Poems.

import {
  sceneFrames,
  type EnNode,
  type EnPoemRuntime,
  type EnPoemSceneDef,
  type Pt,
} from "@/lib/englishPoemsRuntime";

const F = sceneFrames;

function stdRestart(
  b: EnPoemRuntime,
  labels: [EnNode, EnNode],
  poem: number,
  extra?: () => void,
  lockTime = 3,
): void {
  b.stopAll();
  b.stopPoem();
  labels[0].detach();
  labels[1].detach();
  extra?.();
  b.after(0.5, () => {
    b.poem(poem);
    labels[0].attach();
  });
  b.after(lockTime, () => {
    labels[1].attach();
  });
}

// ---------------------------------------------------------------------------
// 0. Apple — «Apples grow on a tree»
// ---------------------------------------------------------------------------
const apple: EnPoemSceneDef = {
  id: "apple",
  title: "Apple",
  titleEn: "Apple",
  titleRu: "Яблоко",
  framesKey: "AppleGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "background0", { x: wp(50), y: hp(50), w, h, z: 1 });

    const treeWidth = [w * 1.1, w * 1.41, w][s];
    const treeX = [wp(50), wp(50), wp(50)][s];
    const treeY = [hp(45), hp(45), hp(52)][s];
    const tree = b.img("treeNode", "tree0", {
      x: treeX,
      y: treeY,
      w: treeWidth,
      h: treeWidth * 1.5,
      z: 2,
    });

    const appleSize = treeWidth * 0.1;
    const smallPos: Array<[number, number]> = [
      [0.2, 0.2],
      [0, 0],
      [-0.2, 0.3],
      [0.12, 0.4],
      [0.25, -0.1],
      [-0.05, 0.15],
      [-0.21, -0.05],
    ];
    const smalls = smallPos.map(([px, py], i) =>
      b.img(`smallAppleNode${i}`, "1apple0", {
        parent: tree,
        x: treeWidth * px,
        y: treeWidth * py,
        w: appleSize,
        h: appleSize,
        z: 4,
        hidden: true,
      }),
    );
    const bigApple = b.img("bigAppleNode", "1apple0", {
      x: wp(50),
      y: hp(50),
      w: wp(90),
      h: wp(90),
      z: 8,
      hidden: true,
    });

    const label1 = b.label("label1", "Apples grow on a tree", {
      x: wp(50),
      y: hp(87),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "You can take this one for free", {
      x: wp(50),
      y: hp(82),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });

    const eatFrames = F("AppleGameScene", "eatApple.frames");
    const appearDelays = [0.3, 0.5, 0.7, 1.1, 1.5, 1.9, 2.3];
    let eating = false;

    function restart() {
      stdRestart(b, [label1, label2], 0, () => {
        bigApple.detach();
        bigApple.setTexture("1apple0");
        smalls.forEach((a) => a.detach());
        eating = false;
        smalls.forEach((a, i) => {
          b.after(appearDelays[i], () => {
            a.attach();
            b.sfx("0appear");
          });
        });
        b.after(5, () => {
          bigApple.attach();
        });
      });
    }

    function eatApple() {
      if (eating || !bigApple.isAttached) return;
      eating = true;
      bigApple.animate(eatFrames, 30 / 60);
      // В исходнике четыре звука «хрум» проигрываются по очереди.
      b.sfx("0hrum_1");
      b.after(0.45, () => b.sfx("0hrum_2"));
      b.after(0.9, () => b.sfx("0hrum_3"));
      b.after(1.35, () => b.sfx("0hrum_4"));
      b.after(1.8, () => {
        eating = false;
      });
    }

    b.onDown(({ x, y }) => {
      b.sfx("click3");
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (bigApple.contains(x, y)) {
        eatApple();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 1. Ball (Gate) — «This is the gate. This is a ball»
// ---------------------------------------------------------------------------
const ball: EnPoemSceneDef = {
  id: "ball",
  title: "Ball",
  titleEn: "Ball & Gate",
  titleRu: "Мяч и ворота",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "1background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const gate = b.img("gateNode", "1gate", {
      x: wp(50),
      y: hp(75),
      w: wp(80),
      h: wp(80),
      z: 5,
      hidden: true,
    });
    const keeper = b.img("goalkeeperNode", "1goalkeeper", {
      x: wp(30),
      y: hp(65),
      w: wp(30),
      h: wp(30),
      z: 2,
      hidden: true,
    });
    const ballNode = b.img("ballNode", "1ball", {
      x: wp(50),
      y: hp(22),
      w: wp(15),
      h: wp(15),
      z: 2,
      hidden: true,
    });

    const label1 = b.label("label1", "This is the gate. This is a ball", {
      x: wp(50),
      y: hp(88),
      fontSize: 26,
      color: "white",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Now you can score a goal", {
      x: wp(50),
      y: hp(82),
      fontSize: 26,
      color: "white",
      z: 7,
      hidden: true,
    });

    // Геометрия футбольных ворот из GateGameScene: штанги и перекладина.
    const radius = wp(15) / 2;
    const backBar = { x: wp(50), y: hp(78), halfW: wp(75) / 2, halfH: wp(1) / 2 };
    const leftPost = { x: wp(14), y: hp(72), halfW: wp(1) / 2, halfH: hp(10) / 2 };
    const rightPost = { x: wp(86), y: hp(72), halfW: wp(1) / 2, halfH: hp(10) / 2 };
    const keeperRadius = wp(30) * 0.45;

    let vx = 0;
    let vy = 0;
    let dragging = false;
    let dragX = 0;
    let dragY = 0;
    let dragVx = 0;
    let dragVy = 0;
    let lastSampleX = 0;
    let lastSampleY = 0;
    let lastSampleT = 0;
    let keeperTime = 0;
    let hlapCooldown = 0;

    function ballRestart() {
      vx = 0;
      vy = 0;
      dragging = false;
      hlapCooldown = 0;
      ballNode.setPos(wp(50), hp(22));
      b.sfx("ballAppear");
    }

    function keeperX(t: number): number {
      const cycle = (t / 2) % 2; // 0..2, каждый отрезок по 2 секунды
      const k = cycle < 1 ? cycle : 2 - cycle;
      return wp(30) + wp(40) * k;
    }

    function bounceOffRect(rect: { x: number; y: number; halfW: number; halfH: number }) {
      const bx = ballNode.relX;
      const by = ballNode.relY;
      const nearestX = Math.max(rect.x - rect.halfW, Math.min(bx, rect.x + rect.halfW));
      const nearestY = Math.max(rect.y - rect.halfH, Math.min(by, rect.y + rect.halfH));
      let dx = bx - nearestX;
      let dy = by - nearestY;
      let dist = Math.hypot(dx, dy);
      if (dist >= radius) return false;
      if (dist < 0.0001) {
        // Центр мяча внутри прямоугольника — выталкиваем по меньшей оси.
        const overlapX = rect.halfW + radius - Math.abs(bx - rect.x);
        const overlapY = rect.halfH + radius - Math.abs(by - rect.y);
        if (overlapX < overlapY) {
          const sign = bx < rect.x ? -1 : 1;
          dx = sign;
          dy = 0;
          ballNode.setPos(bx + sign * overlapX, by);
        } else {
          const sign = by < rect.y ? -1 : 1;
          dx = 0;
          dy = sign;
          ballNode.setPos(bx, by + sign * overlapY);
        }
        dist = 1;
      }
      const nx = dx / dist;
      const ny = dy / dist;
      // Выталкиваем мяч из препятствия.
      const push = radius - (dist === 1 && dx * dx + dy * dy === 1 ? 0 : dist);
      ballNode.setPos(bx + nx * push, by + ny * push);
      const vn = vx * nx + vy * ny;
      if (vn < 0) {
        const restitution = 0.72;
        vx -= (1 + restitution) * vn * nx;
        vy -= (1 + restitution) * vn * ny;
      }
      return true;
    }

    function stepPhysics(dt: number) {
      keeperTime += dt;
      hlapCooldown = Math.max(0, hlapCooldown - dt);
      keeper.setPos(keeperX(keeperTime), keeper.relY);

      if (!ballNode.isAttached) return;

      if (dragging) {
        // Ведём мяч за пальцем и запоминаем скорость для броска.
        const nx = Math.max(radius, Math.min(w - radius, dragX));
        const ny = Math.max(radius, Math.min(h - radius, dragY));
        const now = performance.now();
        const dtSample = (now - lastSampleT) / 1000;
        if (dtSample > 0.008 && dtSample < 0.25) {
          const instVx = (nx - lastSampleX) / dtSample;
          const instVy = (ny - lastSampleY) / dtSample;
          dragVx = dragVx * 0.35 + instVx * 0.65;
          dragVy = dragVy * 0.35 + instVy * 0.65;
          lastSampleX = nx;
          lastSampleY = ny;
          lastSampleT = now;
        }
        ballNode.setPos(nx, ny);
        return;
      }

      if (vx === 0 && vy === 0) return;
      const damp = Math.exp(-0.35 * dt);
      vx *= damp;
      vy *= damp;
      const steps = Math.max(1, Math.ceil((Math.hypot(vx, vy) * dt) / (radius * 0.5)));
      const sub = dt / steps;
      for (let i = 0; i < steps; i += 1) {
        ballNode.setPos(ballNode.relX + vx * sub, ballNode.relY + vy * sub);
        if (!gate.isAttached) continue;
        // Перекладина (линия ворот) — звук «хлопка» при касании.
        const hitBack = bounceOffRect(backBar);
        if (hitBack && hlapCooldown <= 0) {
          b.sfx("hlap");
          hlapCooldown = 0.35;
        }
        bounceOffRect(leftPost);
        bounceOffRect(rightPost);
        // Вратарь — круг.
        if (keeper.isAttached) {
          const kx = keeper.relX;
          const ky = keeper.relY;
          const dx = ballNode.relX - kx;
          const dy = ballNode.relY - ky;
          const dist = Math.hypot(dx, dy);
          const minDist = radius + keeperRadius;
          if (dist < minDist && dist > 0.0001) {
            const nx = dx / dist;
            const ny = dy / dist;
            ballNode.setPos(kx + nx * minDist, ky + ny * minDist);
            const vn = vx * nx + vy * ny;
            if (vn < 0) {
              vx -= 1.85 * vn * nx;
              vy -= 1.85 * vn * ny;
            }
          }
        }
      }
      if (Math.hypot(vx, vy) < 6) {
        vx = 0;
        vy = 0;
      }
      // Мяч вылетел за пределы площадки — возвращаем на место.
      const bx = ballNode.relX;
      const by = ballNode.relY;
      if (bx > wp(110) || bx < -wp(10) || by > hp(110) || by < -wp(10)) {
        ballRestart();
      }
    }

    function restart() {
      stdRestart(b, [label1, label2], 1, () => {
        gate.detach();
        keeper.detach();
        ballNode.detach();
        vx = 0;
        vy = 0;
        dragging = false;
        b.after(1, () => {
          gate.attach();
          keeper.attach();
        });
        b.after(2.5, () => {
          ballRestart();
          ballNode.attach();
        });
      });
      b.tick((dt) => stepPhysics(dt));
    }

    b.onDown((p: Pt) => {
      if (label2.contains(p.x, p.y)) {
        restart();
        return;
      }
      if (ballNode.isAttached && ballNode.contains(p.x, p.y)) {
        dragging = true;
        vx = 0;
        vy = 0;
        dragX = ballNode.relX;
        dragY = ballNode.relY;
        dragVx = 0;
        dragVy = 0;
        lastSampleX = dragX;
        lastSampleY = dragY;
        lastSampleT = performance.now();
      }
    });
    b.onMove((p: Pt) => {
      if (dragging) {
        dragX = p.x;
        dragY = p.y;
      }
    });
    b.onUp(() => {
      if (!dragging) return;
      dragging = false;
      vx = dragVx;
      vy = dragVy;
      const speed = Math.hypot(vx, vy);
      if (speed > 0.45 * w) {
        b.sfx("ballFly");
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 2. Bed — «Boys and girls and even cat»
// ---------------------------------------------------------------------------
const bed: EnPoemSceneDef = {
  id: "bed",
  title: "Bed",
  titleEn: "Bed",
  titleRu: "Кроватка",
  framesKey: "BedGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "2background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const dark = b.rect("darkNode", "rgba(0,0,0,0.75)", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 10,
      hidden: true,
    });
    const boy = b.img("boyNode", "2boy", {
      x: wp(50),
      y: hp(45),
      w,
      h: wp(150),
      z: 2,
      hidden: true,
    });
    const girl = b.img("girlNode", "2girl", {
      x: wp(50),
      y: hp(30),
      w,
      h: w,
      z: 3,
      hidden: true,
    });
    const cat = b.img("catNode", "2cat", {
      x: wp(60),
      y: hp(10),
      w: wp(40),
      h: wp(40),
      z: 4,
      hidden: true,
    });
    const head = b.img("headNode", "2head0", {
      parent: cat,
      x: 0,
      y: 0,
      w: wp(20),
      h: wp(20),
      z: 5,
    });
    const turnOn = b.img("turnOnNode", "on", {
      x: wp(10),
      y: hp(40),
      w: wp(15),
      h: wp(15),
      z: 2,
    });

    const label1 = b.label("label1", "Boys and girls and even cat", {
      x: wp(50),
      y: hp(88),
      fontSize: 26,
      color: "blue",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "In the night will go to bed", {
      x: wp(50),
      y: hp(83),
      fontSize: 26,
      color: "red",
      z: 7,
      hidden: true,
    });

    const headFrames = F("BedGameScene", "turnOnPressed.framesHead");
    let isDark = false;

    function turnOnPressed() {
      b.sfx("turnOff");
      isDark = !isDark;
      if (isDark) {
        dark.attach();
        turnOn.setTexture("off");
      } else {
        dark.detach();
        turnOn.setTexture("on");
      }
      head.animate(headFrames, 2);
    }

    function restart() {
      stdRestart(b, [label1, label2], 2, () => {
        boy.detach();
        girl.detach();
        cat.detach();
        if (isDark) {
          turnOnPressed();
        }
        b.after(1, () => {
          boy.attach();
        });
        b.after(1.6, () => girl.attach());
        b.after(2.8, () => cat.attach());
      });
    }

    b.onDown(({ x, y }) => {
      if (turnOn.contains(x, y)) {
        turnOnPressed();
      }
      if (label2.contains(x, y)) {
        restart();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 3. Clock (Time) — «Time for rest and time for work»
// ---------------------------------------------------------------------------
const clock: EnPoemSceneDef = {
  id: "clock",
  title: "Clock",
  titleEn: "Clock",
  titleRu: "Часы",
  framesKey: "TimeGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bg = b.img("backgroundNode", "3background1", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 1,
    });
    const clockNode = b.img("clockNode", "3time2", {
      x: wp(50),
      y: hp(72),
      w: wp(50),
      h: wp(50),
      z: 2,
    });
    const boy = b.img("boyNode", "3wolk", {
      x: wp(50),
      y: hp(30),
      w: wp(90),
      h: wp(90),
      z: 3,
    });
    const label1 = b.label("label1", "Time for rest and time for work", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Where does time go? In the clock", {
      x: wp(50),
      y: hp(82),
      fontSize: 21,
      color: "white",
      z: 7,
      hidden: true,
    });

    const clockFrames = ["3time4", "3time1", "3time2"];
    const boyFrames = ["3wolk", "3play", "3read"];
    const bgFrames = ["3background1", "3background0", "3background2"];
    let timeNumber = 0;

    function changeClock() {
      b.sfx("changeScreen");
      b.sfx("click2");
      clockNode.setTexture(clockFrames[timeNumber]);
      timeNumber = (timeNumber + 1) % clockFrames.length;
      boy.setTexture(boyFrames[timeNumber]);
      bg.setTexture(bgFrames[timeNumber]);
    }

    function restart() {
      stdRestart(b, [label1, label2], 3);
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (clockNode.contains(x, y)) {
        changeClock();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 4. Door — «Door is very useful thing.»
// ---------------------------------------------------------------------------
const door: EnPoemSceneDef = {
  id: "door",
  title: "Door",
  titleEn: "Door",
  titleRu: "Дверь",
  framesKey: "DoorGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("rainbowNode", "4background0", {
      x: wp(50),
      y: hp(50),
      w: h * 0.8,
      h: h * 1.2,
      z: 0,
    });
    const bg = b.img("backgroundNode", "4background", {
      x: wp(48),
      y: hp(60),
      w: h * 0.8,
      h: h * 1.2,
      z: 1,
    });
    const doorNode = b.img("doorNode", "4door0", {
      x: wp(48),
      y: hp(60),
      w: h * 0.8,
      h: h * 1.2,
      z: 4,
    });
    const key = b.img("keyNode", "4key", {
      x: wp(60),
      y: wp(15),
      w: wp(30),
      h: (wp(30) * 81) / 128,
      z: 10,
      hidden: true,
    });
    const label1 = b.label("label1", "A door is a very useful thing.", {
      x: wp(50),
      y: hp(87),
      fontSize: 26,
      color: "blue",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Use your key, you can come in.", {
      x: wp(50),
      y: hp(80),
      fontSize: 26,
      color: "darkGray",
      z: 7,
      hidden: true,
    });

    const doorFrames = F("DoorGameScene", "openTheDoor.frames");
    let isDoorOpen = false;
    let isDoorScaled = false;
    let touching = false;
    let touchX = 0;
    let touchY = 0;

    function openTheDoor() {
      b.sfx("doorOpen");
      doorNode.animate(doorFrames, 10 / 60);
    }

    function scaleTheDoor() {
      bg.scaleTo(3, 3);
      doorNode.scaleTo(3, 3);
      b.sfx("rainbow");
    }

    function step(dt: number) {
      // Плавно ведём ключ за пальцем (в исходнике moveTo с длительностью 0.5 с).
      if (touching && key.isAttached) {
        const k = 1 - Math.exp(-dt / 0.16);
        key.setPos(key.relX + (touchX - key.relX) * k, key.relY + (touchY - key.relY) * k);
      }
      if (key.isAttached && key.contains(wp(82), hp(39)) && !isDoorOpen) {
        isDoorOpen = true;
        openTheDoor();
        key.detach();
        touching = false;
      }
    }

    function restart() {
      stdRestart(b, [label1, label2], 4, () => {
        isDoorOpen = false;
        isDoorScaled = false;
        touching = false;
        key.detach();
        key.setPos(wp(60), wp(15));
        // Убираем возможные анимации масштаба и возвращаем исходные размеры.
        bg.setScale(1);
        doorNode.setScale(1);
        bg.setTexture("4background");
        doorNode.setTexture("4door0");
        b.after(3.5, () => {
          key.setPos(wp(60), wp(15));
          key.attach();
        });
      }, 3.0);
      b.tick((dt) => step(dt));
    }

    b.onDown((p: Pt) => {
      if (key.isAttached && key.contains(p.x, p.y)) {
        touchX = p.x;
        touchY = p.y;
        touching = true;
      }
      if (isDoorOpen && !isDoorScaled) {
        isDoorScaled = true;
        scaleTheDoor();
      }
      if (label2.contains(p.x, p.y)) {
        restart();
      }
    });
    b.onMove((p: Pt) => {
      touchX = p.x;
      touchY = p.y;
    });
    b.onUp(() => {
      touching = false;
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 5. Cheese — «Mouse want to eat some cheese.»
// ---------------------------------------------------------------------------
const cheese: EnPoemSceneDef = {
  id: "cheese",
  title: "Cheese",
  titleEn: "Cheese",
  titleRu: "Сыр",
  framesKey: "CheeseGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "5background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const cheeseNode = b.img("cheeseNode", "5cheese", {
      x: wp(40),
      y: hp(40),
      w: wp(70),
      h: wp(70),
      z: 2,
    });
    const mouseY = [-wp(20), -wp(20), -wp(15)][s];
    const mouse = b.img("mouseNode", "5mouse", {
      parent: cheeseNode,
      x: wp(50),
      y: mouseY,
      w: wp(40),
      h: wp(40),
      z: 3,
    });
    const label1 = b.label("label1", "Mouse wants to eat some cheese.", {
      x: wp(50),
      y: hp(87),
      fontSize: 23,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Is it tasty? Yes, it is!", {
      x: wp(50),
      y: hp(80.5),
      fontSize: 30,
      color: "black",
      z: 7,
      hidden: true,
    });

    const mouseFrames = F("CheeseGameScene", "startEating.frames");
    const cheeseFrames = F("CheeseGameScene", "startEating.cheseFrames");

    function startEating() {
      mouse.setPos(wp(35), 0);
      mouse.animate(mouseFrames, 0.3);
      cheeseNode.animate(cheeseFrames, 1);
      b.sfx("mouseEat");
    }

    function restart() {
      stdRestart(b, [label1, label2], 5, () => {
        mouse.setPos(wp(50), mouseY);
        mouse.setTexture("5mouse");
        cheeseNode.setTexture("5cheese");
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (mouse.contains(x, y)) {
        startEating();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 6. Cat — «Tim is very swetty cat»
// ---------------------------------------------------------------------------
const cat: EnPoemSceneDef = {
  id: "cat",
  title: "Cat",
  titleEn: "Cat",
  titleRu: "Котик",
  framesKey: "CatGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "6background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const rat = b.img("ratNode", "6rat0", {
      x: wp(85),
      y: hp(12),
      w: wp(50),
      h: wp(50),
      z: 2,
      hidden: true,
    });
    const catNode = b.img("catNode", "6cat5", {
      x: wp(50),
      y: hp(30),
      w: wp(90),
      h: wp(90),
      z: 3,
    });
    const label1 = b.label("label1", "Tim is a very sweet cat", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "yellow",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "But he is not kind to the rat", {
      x: wp(50),
      y: hp(80.5),
      fontSize: 28,
      color: "yellow",
      z: 7,
      hidden: true,
    });

    const ratFrames = F("CatGameScene", "ratRun.frames");
    const swityFrames = F("CatGameScene", "catSwitty.frames");
    const angryFrames = F("CatGameScene", "catEngry.frames");
    let isRat = false;

    function ratRun() {
      isRat = false;
      rat.animate(ratFrames, 6 / 60);
      rat.moveTo(-wp(30), hp(12), 1.3);
      b.sfx("ratRun1");
      b.sfx("ratRun3");
    }

    function catSwitty() {
      catNode.animate(swityFrames, 0.5);
      b.sfx("katMiau");
    }

    function catEngry() {
      catNode.animate(angryFrames, 0.5);
      b.sfx("katMiau");
      b.after(0.6, () => b.sfx("katHiss"));
      b.after(4.1, () => ratRun());
    }

    function restart() {
      stdRestart(b, [label1, label2], 6, () => {
        rat.detach();
        rat.setPos(wp(85), hp(12));
        rat.setTexture("6rat0");
        rat.setScale(1);
        isRat = false;
        b.after(6.5, () => {
          rat.attach();
          isRat = true;
        });
      }, 3.5);
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (rat.contains(x, y)) {
        ratRun();
      }
      if (catNode.contains(x, y)) {
        if (isRat) {
          catEngry();
        } else {
          catSwitty();
        }
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 7. Book — «Texts and pictures in the book»
// ---------------------------------------------------------------------------
const PICTURES = ["3wolk", "6cat0", "1apple0", "3time3", "8mouse0", "9pen", "11dog4", "16sun0"];
const PICTURE_TEXTS = ["Boy", "Cat", "Apple", "Clock", "Mouse", "Pen", "Dog", "Sun"];

const book: EnPoemSceneDef = {
  id: "book",
  title: "Book",
  titleEn: "Book",
  titleRu: "Книга",
  framesKey: "BookGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "7background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const bookNode = b.img("bookNode", "7book0", {
      x: wp(50),
      y: hp(50),
      w,
      h: w,
      z: 2,
    });
    const picture = b.img("pictureNode", "3wolk", {
      parent: bookNode,
      x: wp(20),
      y: 0,
      w: wp(40),
      h: wp(40),
      z: 4,
    });
    const labelForBook = b.label("labelForBook", "Boy", {
      parent: bookNode,
      x: -wp(15),
      y: wp(5),
      fontSize: 34,
      color: "black",
      z: 7,
    });
    const label1 = b.label("label1", "Texts and pictures in the book", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "You can read and you can look", {
      x: wp(50),
      y: hp(82),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });

    const pageFrames = F("BookGameScene", "changePage.frames");
    let currentPage = 0;
    let isChangingPage = false;

    function changePage() {
      if (isChangingPage) return;
      isChangingPage = true;
      currentPage = (currentPage + 1) % PICTURES.length;
      picture.detach();
      bookNode.animate(pageFrames, 4 / 60);
      b.sfx("page");
      b.after(0.5, () => {
        picture.setTexture(PICTURES[currentPage]);
        picture.attach();
      });
      b.after(0.6, () => {
        labelForBook.detach();
        labelForBook.setText(PICTURE_TEXTS[currentPage]);
      });
      b.after(0.9, () => labelForBook.attach());
      b.after(1.5, () => {
        isChangingPage = false;
      });
    }

    function restart() {
      stdRestart(b, [label1, label2], 7, () => {
        isChangingPage = false;
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (bookNode.contains(x, y)) {
        changePage();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 8. Mouse — «This is Jery. He's a mouse.»
// ---------------------------------------------------------------------------
const mouse: EnPoemSceneDef = {
  id: "mouse",
  title: "Mouse",
  titleEn: "Mouse",
  titleRu: "Мышка",
  framesKey: "MouseGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;
    const bgW = [h / 1.5, h / 1.5, w][s];
    const bgH = [h, h, wp(150)][s];

    b.img("backgroundNode", "8floor", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 0 });
    b.img("backgroundNode0", "8wall", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 1 });
    b.img("backgroundNode3", "8wall1", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 1 });
    b.img("backgroundNode2", "8hole", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 1 });
    b.img("backgroundNode4", "8wall2", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 3 });
    const holeSpace = b.rect("holeSpaseNode", "transparent", {
      x: wp(62),
      y: hp(30),
      w: wp(10),
      h: wp(20),
      z: 0,
    });
    const mouseNode = b.img("mouseNode", "8mouse0", {
      x: wp(75),
      y: wp(11),
      w: wp(25),
      h: wp(25),
      z: 4,
    });
    const label1 = b.label("label1", "This is Jerry. He's a mouse.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "This is the hole — the mouse's house", {
      x: wp(50),
      y: hp(81),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });

    const runFrames = F("MouseGameScene", "mouseRun.frames");
    let isRuning = false;
    let isIn = false;
    let isLeft = false;

    function mouseRun() {
      if (isRuning || isIn) return;
      isRuning = true;
      b.sfx("ratRun1");
      b.sfx("ratRun3");
      mouseNode.animate(runFrames, 6 / 60, { repeat: Infinity });
      mouseNode.setZ(2);
      mouseNode.setScale(-1, 1);
      mouseNode.moveTo(wp(15), hp(20), 1, "easeInOut");
      b.after(1, () => {
        mouseNode.setScale(1, 1);
        mouseNode.moveTo(wp(85), hp(30), 1, "easeInOut");
      });
      b.after(2.1, () => {
        isRuning = false;
        if (mouseNode.absY <= hp(31) && mouseNode.absY >= hp(29)) {
          isIn = true;
        }
      });
    }

    function mouseShows() {
      if (!isIn) return;
      b.sfx("ratRun2");
      if (!isLeft) {
        mouseNode.setScale(-mouseNode.sx, 1);
        isLeft = true;
      }
      mouseNode.setTexture("8mouseGo3");
      mouseNode.setPos(wp(75), hp(28));
      mouseNode.moveTo(wp(69), hp(28), 1, "easeInOut");
      b.after(1, () => {
        mouseNode.moveTo(wp(75), hp(28), 0.7, "easeInOut");
      });
    }

    function restart() {
      stdRestart(b, [label1, label2], 8, () => {
        isRuning = false;
        isIn = false;
        if (isLeft) {
          isLeft = false;
          mouseNode.setScale(1, 1);
        }
        mouseNode.setTexture("8mouse0");
        mouseNode.setPos(wp(75), wp(11));
        mouseNode.setZ(4);
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (mouseNode.contains(x, y)) {
        mouseRun();
        return;
      }
      if (holeSpace.contains(x, y)) {
        mouseShows();
      }
    });

    restart();
  },
};

export const EN_POEM_SCENES_1: EnPoemSceneDef[] = [
  apple,
  ball,
  bed,
  clock,
  door,
  cheese,
  cat,
  book,
  mouse,
];
