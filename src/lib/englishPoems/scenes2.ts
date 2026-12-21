// Сцены 10–16 портретных «English Poems»: Elephant, Dog, Boy, Girl, Berry, Moon, Window.

import {
  sceneFrames,
  type EnNode,
  type EnPoemRuntime,
  type EnPoemSceneDef,
  type Pt,
} from "@/lib/englishPoemsRuntime";

const F = sceneFrames;

function standardRestart(
  b: EnPoemRuntime,
  labels: [EnNode, EnNode],
  poem: number,
  extra?: () => void,
  label2Delay = 3,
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
  b.after(label2Delay, () => {
    labels[1].attach();
  });
}

// ---------------------------------------------------------------------------
// 10. Elephant — «Elephant is very huge.»
// ---------------------------------------------------------------------------
const elephant: EnPoemSceneDef = {
  id: "elephant",
  title: "Elephant",
  titleEn: "Elephant",
  titleRu: "Слон",
  framesKey: "ElephantGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "10background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const elephantNode = b.img("elephantNode", "10elephant4", {
      x: wp(35),
      y: hp(30),
      w: wp(140),
      h: wp(140),
      z: 2,
    });
    const monkey = b.img("monkeyNode", "10monkey1", {
      x: wp(85),
      y: wp(25),
      w: wp(80),
      h: wp(80),
      z: 3,
    });
    b.img("kustNode", "10kust", { x: wp(50), y: hp(50), w, h, z: 5 });

    const label1 = b.label("label1", "Elephant is very huge.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "He is generous, not a scrooge.", {
      x: wp(50),
      y: hp(82),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });

    const walkFrames = F("ElephantGameScene", "elephantGo.frames");
    const bananaFrames = F("ElephantGameScene", "giveBanana.frames");
    const monkeyFrames = F("ElephantGameScene", "giveBanana.framesMonkey");
    let canGo = true;
    let canGiveBanana = false;

    function elephantGo() {
      if (!canGo) return;
      canGo = false;
      b.sfx("elephantGo");
      elephantNode.setPos(wp(150), hp(30));
      elephantNode.animate(walkFrames, 12 / 60);
      elephantNode.moveTo(wp(40), hp(30), 6, "easeInOut");
      b.after(5, () => {
        canGo = true;
        canGiveBanana = true;
      });
    }

    function giveBanana() {
      if (!canGiveBanana) return;
      canGiveBanana = false;
      elephantNode.animate(bananaFrames, 0.7);
      monkey.animate(monkeyFrames, 0.7);
      b.after(5, () => {
        canGiveBanana = true;
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 10, () => {
        canGo = true;
        canGiveBanana = false;
        monkey.setTexture("10monkey1");
        elephantNode.setTexture("10elephant4");
        elephantGo();
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (elephantNode.contains(x, y) || monkey.contains(x, y)) {
        // Манки также реагирует на нажатие (как часть сцены), обезьянка получает банан.
        giveBanana();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 11. Dog — «Who is it? It is a dog.»
// ---------------------------------------------------------------------------
const dog: EnPoemSceneDef = {
  id: "dog",
  title: "Dog",
  titleEn: "Dog",
  titleRu: "Собачка",
  framesKey: "DogGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "11background", { x: wp(50), y: hp(50), w, h, z: 1 });
    b.img("treeNode2", "11tree1", { x: wp(65), y: hp(40), w, h: wp(150), z: 3.5 });
    b.img("treeNode1", "11tree2", { x: wp(10), y: hp(60), w, h: wp(150), z: 3.5 });
    const fogImages = [
      ["fogNode7", "11fog7", 3],
      ["fogNode6", "11fog6", 4],
      ["fogNode5", "11fog5", 4],
      ["fogNode4", "11fog4", 5],
      ["fogNode3", "11fog3", 6],
    ] as const;
    for (const [id, image, z] of fogImages) {
      b.img(id, image, { x: wp(50), y: hp(50), w, h, z });
    }
    const fog2 = b.img("fogNode2", "11fog2", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 7,
      flipX: true,
    });
    b.img("fogNode1", "11fog1", { x: wp(50), y: hp(50), w, h, z: 8 });
    const dogNode = b.img("dogNode", "11dog", {
      x: wp(80),
      y: hp(20),
      w: wp(60),
      h: wp(90),
      z: 6.5,
    });

    const label1 = b.label("label1", "Who is it? It is a dog.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "The dog is hidden in the fog.", {
      x: wp(50),
      y: hp(81),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    const runFrames = F("DogGameScene", "dogGo.frames");
    let isGo = false;
    // В исходнике isBone изначально false: первый забег заканчивается кадром 11dog5,
    // следующий — 11dog4, и так по очереди.
    let isBone = false;

    function dogGo() {
      if (isGo) return;
      isGo = true;
      b.sfx("dog");
      // 80 кадров по 0.1 с = ровно 8 секунд бега; после них ставится финальный кадр с косточкой.
      dogNode.animate(runFrames, 6 / 60);
      // Бег из стороны в сторону: 4 отрезка по 2 секунды, с разворотом спрайта.
      dogNode.moveTo(0, hp(20), 2, "easeInOut");
      b.after(2, () => {
        dogNode.sx = -1;
        dogNode.setPos(0, hp(20));
        dogNode.moveTo(wp(80), hp(20), 2, "easeInOut");
      });
      b.after(4, () => {
        dogNode.sx = 1;
        dogNode.setPos(wp(80), hp(20));
        dogNode.moveTo(0, hp(20), 2, "easeInOut");
      });
      b.after(6, () => {
        dogNode.sx = -1;
        dogNode.setPos(0, hp(20));
        dogNode.moveTo(wp(80), hp(20), 2, "easeInOut");
      });
      b.after(8, () => {
        dogNode.sx = 1;
        dogNode.setPos(wp(80), hp(20));
        const frame = isBone ? "11dog4" : "11dog5";
        isBone = !isBone;
        dogNode.setTexture(frame);
        isGo = false;
      });
      b.after(7, () => {
        fog2.moveTo(wp(50), hp(45), 3, "easeInOut");
      });
      b.after(11, () => {
        fog2.moveTo(wp(50), hp(50), 4, "easeInOut");
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 11, () => {
        isGo = false;
        dogNode.setScale(1, 1);
        dogNode.setPos(wp(80), hp(20));
        dogNode.setTexture("11dog");
        fog2.setPos(wp(50), hp(50));
        dogGo();
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (dogNode.contains(x, y)) {
        b.sfx("gav");
        dogGo();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 12. Boy — «David is a naughty boy.»
// ---------------------------------------------------------------------------
const boy: EnPoemSceneDef = {
  id: "boy",
  title: "Boy",
  titleEn: "Boy",
  titleRu: "Мальчик",
  framesKey: "BoyGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bg = b.img("backgroundNode", "12ackgroundFor1-9", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 1,
    });
    const doorNode = b.img("doorNode", "12doorFor10-34", {
      parent: bg,
      x: 0,
      y: 0,
      w,
      h,
      z: 1.5,
      hidden: true,
    });
    const motherY = [hp(55), hp(50), hp(55)][s];
    const mother = b.img("motherNode", "12mother", {
      x: wp(30),
      y: motherY,
      w: wp(50),
      h: w,
      z: 3,
      hidden: true,
    });
    const boyNode = b.img("boyNode", "0000001", {
      x: wp(50),
      y: wp(50),
      w,
      h: w,
      z: 2,
    });

    const label1 = b.label("label1", "David is a naughty boy.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Sword. It is his favorite toy.", {
      x: wp(50),
      y: hp(82),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });

    const runFrames = F("BoyGameScene", "boyRun.frames");
    const fightFrames = F("BoyGameScene", "boyFight.frames");
    let isFirstScene = true;
    let canFight = false;
    let saidHay = false;

    function setSecondScene() {
      bg.setTexture("12backgroundFor10-34");
      doorNode.attach();
      boyNode.setTexture("0000010");
      boyNode.attach();
    }

    function boyRun() {
      boyNode.animate(runFrames, 10 / 60, {
        onDone: () => {
          boyNode.detach();
        },
      });
      b.after(0.8, () => b.sfx("vjuh"));
      // Если анимация уже завершилась (stopAll не вызывался) — через 3 с появится второй план.
      b.after(3, () => {
        if (!boyNode.isAttached) {
          setSecondScene();
          canFight = true;
        }
      });
    }

    function boyFight() {
      if (!canFight) return;
      canFight = false;
      boyNode.animate(fightFrames, 9 / 60);
      b.after(0.8, () => b.sfx("swordVjuh"));
      b.after(1.2, () => b.sfx("bitTable"));
      b.after(1.8, () => b.sfx("swordFall"));
      b.after(4, () => {
        if (!isFirstScene) {
          mother.attach();
        }
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 12, () => {
        bg.setTexture("12ackgroundFor1-9");
        isFirstScene = true;
        canFight = false;
        saidHay = false;
        doorNode.detach();
        mother.detach();
        boyNode.setPos(wp(50), wp(50));
        boyNode.setTexture("0000001");
        boyNode.attach();
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (mother.contains(x, y)) {
        if (!saidHay) {
          saidHay = true;
          b.sfx("hay");
        }
      }
      if (boyNode.contains(x, y)) {
        const wasFirst = isFirstScene;
        if (isFirstScene) {
          isFirstScene = false;
          boyRun();
        }
        if (!wasFirst) {
          boyFight();
        }
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 13. Girl — «This is girl. Her name is Katty.»
// ---------------------------------------------------------------------------
const girl: EnPoemSceneDef = {
  id: "girl",
  title: "Girl",
  titleEn: "Girl",
  titleRu: "Девочка",
  framesKey: "GirlGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "13background", { x: wp(50), y: hp(50), w, h, z: 1 });
    b.img("flowersNode", "13klumba", { x: wp(50), y: hp(50), w, h, z: 3 });
    const grass = b.img("grassNode", "clear-image", {
      x: wp(50),
      y: wp(50),
      w,
      h: w,
      z: 3,
    });
    const girlY = [hp(48), hp(46), hp(50)][s];
    const girlNode = b.img("girlNode", "13girl1", {
      x: wp(50),
      y: girlY,
      w,
      h: wp(150),
      z: 4,
    });
    const girlZone = b.rect("girlZone", "transparent", {
      x: wp(50),
      y: hp(50),
      w: wp(70),
      h: wp(70),
      z: 4,
    });

    const label1 = b.label("label1", "This is a girl. Her name is Katty.", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "She is kind and very pretty.", {
      x: wp(50),
      y: hp(81),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    const waterFrames = F("GirlGameScene", "waterFlowers.frames");
    let canWater = true;
    let grassStateNumber = 1;

    function waterFlowers() {
      if (!canWater) return;
      canWater = false;
      b.sfx("waterFlowers");
      b.sfx("girlhihi");
      girlNode.animate(waterFrames, 12 / 60);
      b.after(2, () => {
        canWater = true;
      });
    }

    function kaplaFall() {
      const kx = wp(30) + Math.floor(Math.random() * 40) * wp(1);
      const kapla = b.spawnImg("13kapla", {
        x: kx,
        y: hp(35),
        w: wp(2),
        h: wp(2),
        z: 2,
      });
      kapla.moveTo(kx, -hp(30), 1, "easeIn");
      b.after(1, () => kapla.destroy());
    }

    function manyKapla() {
      for (let i = 0; i < 4; i += 1) {
        b.after(i + 4, () => kaplaFall());
      }
    }

    function grassGrow() {
      manyKapla();
      b.after(7, () => {
        if (grassStateNumber < 7 && grassStateNumber >= 0) {
          grassStateNumber += 1;
          grass.setTexture(`13flowers${grassStateNumber}`);
        }
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 13, () => {
        grassStateNumber = 1;
        grass.setTexture("clear-image");
        girlNode.setTexture("13girl1");
        canWater = true;
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (girlZone.contains(x, y)) {
        waterFlowers();
        grassGrow();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 14. Berry — «Watermelon, rowan, cherry.»
// ---------------------------------------------------------------------------
const berry: EnPoemSceneDef = {
  id: "berry",
  title: "Berry",
  titleEn: "Berry",
  titleRu: "Ягоды",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "16background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const berryNode = b.img("berryNode", "14berry0", {
      x: wp(50),
      y: hp(50),
      w,
      h: w,
      z: 2,
    });
    const buttonY = [wp(25), wp(25), wp(7)][s];
    const button = b.img("buttonNode", "14button0", {
      x: wp(50),
      y: buttonY,
      w: wp(50),
      h: wp(50),
      z: 2,
    });
    const label1 = b.label("label1", "Watermelon, rowan, cherry.", {
      x: wp(50),
      y: hp(88),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "We can call all of them berries.", {
      x: wp(50),
      y: hp(82),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });

    let currentBerry = 0;

    function restart() {
      standardRestart(b, [label1, label2], 14, () => {
        berryNode.setTexture("14berry0");
        b.after(1.5, () => {
          berryNode.setTexture("14berry1");
        });
        b.after(3, () => {
          berryNode.setTexture("14berry2");
        });
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (button.contains(x, y)) {
        currentBerry = (currentBerry + 1) % 12;
        berryNode.setTexture(`14berry${currentBerry}`);
        button.setTexture(`14button${currentBerry % 2}`);
        b.sfx("click7");
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 15. Moon — «Jump in rocket very soon.»
// ---------------------------------------------------------------------------
const moon: EnPoemSceneDef = {
  id: "moon",
  title: "Moon",
  titleEn: "Moon",
  titleRu: "Луна",
  framesKey: "MoonGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bgW = [h / 1.5, h / 1.5, w][s];
    const bgH = [h, h, wp(150)][s];
    const rocketY = [hp(24), hp(20), hp(30)][s];

    b.img("backgroundNode", "15background", { x: wp(50), y: hp(50), w: bgW, h: bgH, z: 1 });
    b.img("backgroundNode2", "15erath", { x: wp(50), y: wp(75), w, h: wp(150), z: 2 });
    b.img("backgroundNode3", "15erath2", { x: wp(5), y: hp(20), w: wp(50), h: wp(75), z: 3 });

    const rocket = b.img("rocketNode", "15rocket", {
      x: wp(23),
      y: rocketY,
      w: wp(50),
      h: wp(75),
      z: 7,
    });
    const boyNode = b.img("boyNode", "15boy", {
      x: wp(87),
      y: hp(5),
      w: wp(30),
      h: wp(45),
      z: 6,
    });

    const label1 = b.label("label1", "Jump in the rocket very soon.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "green",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "We'll fly to the moon together.", {
      x: wp(50),
      y: hp(80.5),
      fontSize: 28,
      color: "blue",
      z: 7,
      hidden: true,
    });

    const boyFrames = F("MoonGameScene", "boyGo.frames");
    let isGo = false;
    let canFly = false;

    function boyGo() {
      if (isGo) return;
      isGo = true;
      b.sfx("spaseMusic");
      boyNode.animate(boyFrames, 20 / 60);
      boyNode.moveTo(wp(20), hp(5), 3, "easeInOut");
      b.after(3, () => {
        boyNode.moveTo(wp(20), hp(20), 1, "easeInOut");
      });
      b.after(4, () => {
        boyNode.detach();
        boyNode.setPos(wp(87), hp(5));
        canFly = true;
      });
    }

    function rocketGo() {
      if (!canFly) return;
      canFly = false;
      b.sfx("roketFly");
      const y0 = rocket.relY;
      const x0 = rocket.relX;
      b.tween(rocket, 5, (k) => {
        rocket.relY = y0 + (hp(93) - y0) * k;
      });
      b.tween(rocket, 5, (k) => {
        rocket.relX = x0 + (wp(34) - x0) * k;
      });
      b.tween(rocket, 1, (k) => {
        const s0 = 1 + (0.99 - 1) * k;
        rocket.sx = s0;
        rocket.sy = s0;
      });
      b.after(1, () => {
        b.tween(rocket, 4, (k) => {
          const s1 = 0.99 * (1 - 0.9 * k);
          rocket.sx = s1;
          rocket.sy = s1;
        });
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 15, () => {
        isGo = false;
        canFly = false;
        rocket.setScale(1, 1);
        rocket.setPos(wp(23), rocketY);
        boyNode.setTexture("15boy");
        boyNode.setPos(wp(87), hp(5));
        boyNode.attach();
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (boyNode.contains(x, y)) {
        boyGo();
      }
      if (rocket.contains(x, y)) {
        rocketGo();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 16. Window — «Windows. They consist of glass.»
// ---------------------------------------------------------------------------
const windowScene: EnPoemSceneDef = {
  id: "window",
  title: "Window",
  titleEn: "Window",
  titleRu: "Окошко",
  framesKey: "WindowGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "16background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const sun = b.img("sunNode", "16sun0", {
      x: w,
      y: hp(30),
      w: wp(50),
      h: wp(50),
      z: 1.5,
    });
    b.img("backgroundNode2", "16background2", { x: wp(50), y: hp(50), w, h, z: 2 });
    b.img("windowNode", "16window", { x: wp(50), y: hp(50), w, h, z: 3 });
    const flowerNode = b.img("flowerNode", "16flower", {
      x: wp(78),
      y: hp(33),
      w,
      h,
      z: 4,
    });
    const flowerNode1 = b.img("flowerNode1", "16flower1", {
      parent: flowerNode,
      x: wp(3),
      y: hp(15),
      w: wp(55),
      h: wp(40),
      z: 4,
    });
    const sunShine = b.rect("sunShine", "rgba(255,255,0,0.3)", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 10,
      hidden: true,
    });

    const label1 = b.label("label1", "Windows. They consist of glass.", {
      x: wp(50),
      y: hp(88),
      fontSize: 23,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "So the sun can look at us.", {
      x: wp(50),
      y: hp(82),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    const sunFrames = F("WindowGameScene", "sunSmile.frames");
    const flowerFrames = F("WindowGameScene", "sunSmile.flowerFrames");

    function sunSmile() {
      sun.animate(sunFrames, 50 / 60);
      sunShine.attach();
      b.after(4, () => sunShine.detach());
      flowerNode1.animate(flowerFrames, 30 / 60);
      b.after(1, () => b.sfx("sunSmile"));
      b.after(1.7, () => b.sfx("flowerSmile"));
    }

    function restart() {
      standardRestart(b, [label1, label2], 16, () => {
        sun.setPos(w, hp(30));
        sun.moveTo(wp(35), hp(65), 6, "easeInOut");
        sunShine.detach();
        sun.setTexture("16sun0");
        flowerNode1.setTexture("16flower1");
      });
    }

    b.onDown((p: Pt) => {
      if (label2.contains(p.x, p.y)) {
        restart();
        return;
      }
      if (sun.contains(p.x, p.y)) {
        sunSmile();
      }
    });

    restart();
  },
};

export const EN_POEM_SCENES_2: EnPoemSceneDef[] = [
  elephant,
  dog,
  boy,
  girl,
  berry,
  moon,
  windowScene,
];
