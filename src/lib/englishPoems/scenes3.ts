// Сцены 17–24 портретных «English Poems»: Cow, Flowers, Star, Seasons, Car, Cake, Wall, Ship.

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
// 17. Cow — «Peggy is a kind cow.»
// ---------------------------------------------------------------------------
const cow: EnPoemSceneDef = {
  id: "cow",
  title: "Cow",
  titleEn: "Cow",
  titleRu: "Корова",
  framesKey: "CowGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "18background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const cowNode = b.img("cowNode", "18cow0", {
      x: wp(65),
      y: hp(20),
      w: wp(70),
      h: wp(105),
      z: 2,
    });
    const table = b.img("tableNode", "18table", {
      x: wp(18),
      y: hp(10),
      w: wp(30),
      h: wp(24),
      z: 3,
    });
    const glass = b.img("glassNode", "18glass-full", {
      parent: table,
      x: -wp(5),
      y: wp(15),
      w: wp(16),
      h: wp(24),
      z: 4,
    });

    const label1 = b.label("label1", "Peggy is a kind cow.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Drink this cup of milk right now.", {
      x: wp(50),
      y: hp(81),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });

    const muFrames = F("CowGameScene", "muuu.frames");
    const homeX = -wp(5);
    const homeY = wp(15);
    let isDrinking = false;

    function muuu() {
      b.sfx("muu");
      cowNode.animate(muFrames, 0.5);
      if (!isDrinking) {
        glass.setTexture("18glass-full");
      }
    }

    function drinkIt() {
      if (isDrinking) return;
      isDrinking = true;
      // Стакан подлетает к центру, увеличивается, молоко «выпивается» и стакан возвращается.
      glass.moveTo(wp(50), hp(50), 2, "easeInOut");
      b.tween(glass, 2, (k) => {
        const s = 1 + 1.4 * k;
        glass.sx = s;
        glass.sy = s;
      });
      b.after(2, () => b.sfx("drink"));
      b.after(2.7, () => glass.setTexture("18glass-empty"));
      b.after(2.7, () => {
        const s0 = glass.sx;
        b.tween(glass, 2.4, (k) => {
          const s = s0 + (1 - s0) * k;
          glass.sx = s;
          glass.sy = s;
        });
        glass.moveTo(homeX, homeY, 2.4, "easeInOut");
      });
      b.after(5.4, () => {
        isDrinking = false;
      });
    }

    function restart() {
      standardRestart(b, [label1, label2], 17, () => {
        isDrinking = false;
        glass.setScale(1, 1);
        glass.setPos(homeX, homeY);
        glass.setTexture("18glass-full");
        cowNode.setTexture("18cow0");
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (cowNode.contains(x, y)) {
        muuu();
      }
      if (glass.contains(x, y)) {
        drinkIt();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 18. Flowers — «Do you like these pleasant view?»
// ---------------------------------------------------------------------------
const flowers: EnPoemSceneDef = {
  id: "flowers",
  title: "Flowers",
  titleEn: "Flowers",
  titleRu: "Цветы",
  framesKey: "FlowersGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "19background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const boyNode = b.img("boyNode", "19boy1", {
      x: wp(55),
      y: wp(48),
      w: wp(120),
      h: wp(120),
      z: 2,
    });
    const girlNode = b.img("girlNode", "19girl1", {
      x: wp(10),
      y: wp(55),
      w: wp(120),
      h: wp(120),
      z: 2,
    });
    const label1 = b.label("label1", "Do you like this pleasant view?", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "These are flowers for you.", {
      x: wp(50),
      y: hp(81),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    const boyFrames = F("FlowersGameScene", "presentFlowers.boyFrames");
    const girlFrames = F("FlowersGameScene", "presentFlowers.girlFrames");

    function presentFlowers() {
      boyNode.animate(boyFrames, 0.5);
      girlNode.animate(girlFrames, 0.5);
      b.after(2, () => b.sfx("girlhihi"));
    }

    function restart() {
      standardRestart(b, [label1, label2], 18, () => {
        boyNode.setTexture("19boy1");
        girlNode.setTexture("19girl1");
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (boyNode.contains(x, y)) {
        presentFlowers();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 19. Star — «I can see the stars in night.»
// ---------------------------------------------------------------------------
const star: EnPoemSceneDef = {
  id: "star",
  title: "Star",
  titleEn: "Star",
  titleRu: "Звёзды",
  framesKey: "StarGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bg = b.img("backgroundNode", "20stars0", {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 1,
    });
    const tapSquare = b.rect("tapSquareNode", "transparent", {
      x: wp(50),
      y: wp(50),
      w,
      h: w,
      z: 2,
    });

    const label1 = b.label("label1", "I can see the stars at night.", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "orange",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "The sky is black and the stars are white.", {
      x: wp(50),
      y: hp(82),
      fontSize: 22,
      color: "orange",
      z: 7,
      hidden: true,
    });

    const turnFrames = F("StarGameScene", "turnToBlack.frames");
    const mercFrames = F("StarGameScene", "mercanie.frames");
    b.preload(turnFrames);
    b.preload(mercFrames);
    b.preload(["20kometa"]);

    let isDarkSky = false;
    let canTurnBlack = true;

    function turnToBlack() {
      if (!canTurnBlack) return;
      canTurnBlack = false;
      bg.animate(turnFrames, 10 / 60);
      b.after(5, () => {
        isDarkSky = true;
      });
    }

    function mercanie() {
      const x = Math.floor(Math.random() * 100) * wp(1);
      const y = hp(20) + Math.floor(Math.random() * 80) * hp(1);
      const s = b.spawnImg("20Mercanie1", {
        x,
        y,
        w: wp(12),
        h: wp(12),
        z: 4,
      });
      s.animate(mercFrames, 0.2, {
        onDone: () => {
          s.destroy();
        },
      });
    }

    function severalMerchanie() {
      b.sfx("starsFlash");
      for (let i = 0; i <= 25; i += 1) {
        b.after(i / 4, () => mercanie());
      }
    }

    function startKometa() {
      const idx = Math.floor(Math.random() * 20);
      const addH = hp(5) * idx;
      const k = b.spawnImg("20kometa", {
        x: hp(160),
        y: hp(280) + addH,
        w: wp(30),
        h: wp(30),
        z: 5,
      });
      k.setRot(Math.PI / 8);
      k.moveTo(-hp(10), -hp(70) + addH, 3, "linear");
      b.after(3, () => k.destroy());
    }

    function manyKomets() {
      for (let i = 0; i <= 15; i += 1) {
        b.after(i / 3, () => startKometa());
      }
    }

    function restart() {
      standardRestart(b, [label1, label2], 19, () => {
        bg.setTexture("20stars0");
        isDarkSky = false;
        canTurnBlack = true;
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (tapSquare.contains(x, y)) {
        if (isDarkSky) {
          if (Math.floor(Math.random() * 10) !== 0) {
            severalMerchanie();
          } else {
            manyKomets();
          }
        } else {
          turnToBlack();
        }
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 20. Seasons — «Spring is green. Winter is white.»
// ---------------------------------------------------------------------------
const SEASON_COLORS = ["#ccffcc", "#ffffff", "#ffffb3", "#98dff5"];
const SEASON_TEXTURES = [
  "21spring1",
  "21winter1",
  "21autumn1",
  "21summer1",
  "21spring2",
  "21winter2",
  "21autumn2",
  "21summer2",
];

const seasons: EnPoemSceneDef = {
  id: "seasons",
  title: "Seasons",
  titleEn: "Seasons",
  titleRu: "Времена года",
  framesKey: "SeasonsGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bg = b.rect("backgroundNode", SEASON_COLORS[0], {
      x: wp(50),
      y: hp(50),
      w,
      h,
      z: 1,
    });
    const seasonY = [hp(45), hp(45), wp(55)][s];
    const seasonNode = b.img("seasonNode", "21spring1", {
      x: wp(50),
      y: seasonY,
      w,
      h: w,
      z: 2,
    });

    const label1 = b.label("label1", "Spring is green. Winter is white.", {
      x: wp(50),
      y: hp(87),
      fontSize: 23,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Autumn is yellow. Summer is bright.", {
      x: wp(50),
      y: hp(82),
      fontSize: 21,
      color: "black",
      z: 7,
      hidden: true,
    });

    const textureByPhase: Record<number, string> = {
      1: "21winter1",
      2: "21autumn1",
      3: "21summer1",
    };
    const colorByPhase: Record<number, string> = {
      1: SEASON_COLORS[1],
      2: SEASON_COLORS[2],
      3: SEASON_COLORS[3],
    };

    let currentSeason = 0;
    let canBeChanged = false;

    function changeSeason() {
      if (!canBeChanged) return;
      b.sfx("changeColor");
      currentSeason = (currentSeason + 1) % 8;
      bg.el.style.backgroundColor = SEASON_COLORS[currentSeason % 4];
      seasonNode.setTexture(SEASON_TEXTURES[currentSeason]);
    }

    function restart() {
      standardRestart(b, [label1, label2], 21, () => {
        currentSeason = 0;
        canBeChanged = false;
        bg.el.style.backgroundColor = SEASON_COLORS[0];
        seasonNode.setTexture("21spring1");
        // Вступление: времена года сменяют друг друга каждые 2 секунды.
        b.after(2, () => {
          bg.el.style.backgroundColor = colorByPhase[1];
          seasonNode.setTexture(textureByPhase[1]);
        });
        b.after(4, () => {
          bg.el.style.backgroundColor = colorByPhase[2];
          seasonNode.setTexture(textureByPhase[2]);
        });
        b.after(6, () => {
          bg.el.style.backgroundColor = colorByPhase[3];
          seasonNode.setTexture(textureByPhase[3]);
        });
        b.after(9, () => {
          canBeChanged = true;
        });
      }, 3);
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (seasonNode.contains(x, y)) {
        changeSeason();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 21. Car — «It's a driver in the car.»
// ---------------------------------------------------------------------------
const car: EnPoemSceneDef = {
  id: "car",
  title: "Car",
  titleEn: "Car",
  titleRu: "Машина",
  framesKey: "CarGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    const bg = b.img("backgroundNode", "22background", {
      x: h * 1.5,
      y: hp(50),
      w: h * 3,
      h,
      z: 1,
    });
    const carNode = b.img("carNode", "22car", {
      x: wp(50),
      y: wp(30),
      w,
      h: wp(60),
      z: 2,
    });
    const wheel1 = b.img("wheelNode1", "22wheel", {
      parent: carNode,
      x: -wp(22),
      y: -wp(12),
      w: wp(30),
      h: wp(30),
      z: 3,
    });
    const wheel2 = b.img("wheelNode2", "22wheel", {
      parent: carNode,
      x: wp(22),
      y: -wp(12),
      w: wp(30),
      h: wp(30),
      z: 3,
    });
    const vihlop = b.img("vihlopNode", "clear-image", {
      parent: carNode,
      x: -wp(43),
      y: 0,
      w: wp(30),
      h: wp(30),
      z: 3,
    });

    const label1 = b.label("label1", "It's a driver in the car.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "He can take us very far.", {
      x: wp(50),
      y: hp(81),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    const smokeFrames = F("CarGameScene", "go.frames");
    let isGoing = false;

    function go() {
      if (isGoing) return;
      isGoing = true;
      bg.moveTo(w - h * 1.5, hp(50), 5, "easeInOut");
      vihlop.animate(smokeFrames, 10 / 60);
      wheel1.rotateBy(-Math.PI * 5, 5);
      wheel2.rotateBy(-Math.PI * 5, 5);
      b.sfx("carDrive");
    }

    function restart() {
      standardRestart(b, [label1, label2], 20, () => {
        isGoing = false;
        bg.setPos(h * 1.5, hp(50));
        wheel1.setRot(0);
        wheel2.setRot(0);
        vihlop.setTexture("clear-image");
      });
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      if (carNode.contains(x, y)) {
        go();
      }
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 22. Cake — «Cake with cream. We all like it.»
// ---------------------------------------------------------------------------
const cake: EnPoemSceneDef = {
  id: "cake",
  title: "Cake",
  titleEn: "Cake",
  titleRu: "Тортик",
  framesKey: "CakeGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "23background", { x: wp(50), y: hp(50), w, h, z: 1 });
    const cake0 = b.img("cakeNode0", "23tort0", {
      x: wp(40),
      y: hp(53),
      w: wp(70),
      h: wp(70),
      z: 2,
    });
    b.img("cakeNode1", "23tort1", {
      x: wp(40),
      y: hp(53),
      w: wp(70),
      h: wp(70),
      z: 4,
    });
    const fireFrames = ["23fire1", "23fire2", "23fire3", "23fire4"];
    b.preload(fireFrames);
    const firePositions: Array<[number, number, number]> = [
      [-wp(7.5), wp(28.7), 0.2],
      [-wp(1.2), wp(28.7), 0.24],
      [wp(5), wp(28.7), 0.22],
    ];
    const fires = firePositions.map(([fx, fy, tpf], i) => ({
      node: b.img(`fireNode${i + 1}`, "23fire1", {
        parent: cake0,
        x: fx,
        y: fy,
        w: wp(7),
        h: wp(7),
        z: 0,
      }),
      tpf,
    }));

    const piece = b.img("pieceNode", "23piece", {
      x: wp(52.5),
      y: hp(51.7),
      w: wp(70),
      h: wp(70),
      z: 3,
    });
    const spoon = b.img("spoonNode", "23spoon", {
      x: wp(78),
      y: hp(40),
      w: wp(30),
      h: wp(30),
      z: 6,
    });

    const label1 = b.label("label1", "Cake with cream. We all like it.", {
      x: wp(50),
      y: hp(87),
      fontSize: 24,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "It is beautiful and sweet.", {
      x: wp(50),
      y: hp(82),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });

    const spoonTextures = ["23spoon1", "23spoon2", "23spoon3"];
    let cakeEat = false;
    let touching = false;
    let touchX = 0;
    let touchY = 0;
    let holdTime = 0;
    let spoonExtraY = 0;

    function pieceRunAway() {
      piece.moveTo(wp(150), h, 3, "easeInOut");
      if (!cakeEat) {
        cakeEat = true;
        b.after(1.5, () => b.sfx("eatCake"));
      }
    }

    function stepSpoon(dt: number) {
      if (touching) {
        const k = 1 - Math.exp(-dt / 0.15);
        const tx = touchX;
        const ty = touchY + spoonExtraY;
        spoon.setPos(spoon.relX + (tx - spoon.relX) * k, spoon.relY + (ty - spoon.relY) * k);
        holdTime += dt;
        if (holdTime > 1) {
          spoonExtraY = wp(40);
          // Редкий «сюрприз»: ложка становится огромной и меняет картинку.
          const p = 1 - Math.pow(29 / 30, dt * 60);
          if (Math.random() < p) {
            const idx = Math.floor(Math.random() * 3);
            spoon.setTexture(spoonTextures[idx]);
            const sign = Math.random() < 0.5 ? -1 : 1;
            spoon.setScale(sign * 3, 3);
          }
        } else {
          spoon.setTexture("23spoon");
          spoon.setScale(1, 1);
          spoonExtraY = 0;
        }
      } else {
        spoon.setTexture("23spoon");
        spoon.setScale(1, 1);
        spoonExtraY = 0;
        holdTime = 0;
      }
    }

    function restart() {
      standardRestart(b, [label1, label2], 22, () => {
        piece.setPos(wp(52.5), hp(51.6));
        cakeEat = false;
        touching = false;
        holdTime = 0;
        spoonExtraY = 0;
        spoon.setScale(1, 1);
        spoon.setTexture("23spoon");
        spoon.setPos(wp(78), hp(40));
        // Свечки горят постоянно; перезапускаем анимацию после stopAll.
        for (const fire of fires) {
          fire.node.animate(fireFrames, fire.tpf, { repeat: Infinity });
        }
      });
      b.tick((dt) => stepSpoon(dt));
    }

    b.onDown((p: Pt) => {
      if (spoon.contains(p.x, p.y)) {
        touchX = p.x;
        touchY = p.y;
        touching = true;
      }
      if (label2.contains(p.x, p.y)) {
        restart();
        return;
      }
      if (cake0.contains(p.x, p.y)) {
        pieceRunAway();
      }
    });
    b.onMove((p: Pt) => {
      touchX = p.x;
      touchY = p.y;
    });
    b.onUp(() => {
      touching = false;
      holdTime = 0;
    });

    restart();
  },
};

// ---------------------------------------------------------------------------
// 23. Wall — «Very long and very tall.»
// ---------------------------------------------------------------------------
const wall: EnPoemSceneDef = {
  id: "wall",
  title: "Wall",
  titleEn: "Wall",
  titleRu: "Стена",
  framesKey: "WallGameScene",
  build(b) {
    const { w, h } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "24background", { x: wp(50), y: hp(50), w, h, z: 1 });

    // 11 кирпичиков, которые можно перетаскивать (addAllbricksPlaces).
    const bricks: EnNode[] = [];
    for (let i = 0; i <= 10; i += 1) {
      bricks.push(
        b.img(`brick${i}`, "24brick_cut", {
          x: wp(19.5),
          y: hp(13),
          w: wp(19),
          h: hp(6),
          z: 3,
        }),
      );
    }
    bricks[0].setPos(wp(19.5), hp(43));
    bricks[3].setTexture("24brick_cut2").setPos(wp(39.5), hp(13));
    bricks[6].setTexture("24brick_cut2");
    bricks[8].setTexture("24brick_cut2").setPos(wp(39.5), hp(13));

    const label1 = b.label("label1", "Very long and very tall.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "It's the great Chinese Wall.", {
      x: wp(50),
      y: hp(81),
      fontSize: 26,
      color: "black",
      z: 7,
      hidden: true,
    });

    let touching = false;
    let caught: EnNode | null = null;
    let touchX = 0;
    let touchY = 0;
    let wallImage: EnNode | null = null;

    function step(dt: number) {
      if (touching && caught && caught.isAttached) {
        const k = 1 - Math.exp(-dt / 0.16);
        caught.setPos(
          caught.relX + (touchX - caught.relX) * k,
          caught.relY + (touchY - caught.relY) * k,
        );
      }
    }

    function restart() {
      b.stopAll();
      b.stopPoem();
      label1.detach();
      label2.detach();
      touching = false;
      caught = null;
      // На время проигрывания стиха поверх сцены показывается большая картинка стены.
      wallImage?.destroy();
      const bigWall = b.spawnImg("24wall1", {
        x: wp(50),
        y: hp(50) - wp(10),
        w,
        h: w,
        z: 20,
      });
      wallImage = bigWall;
      b.after(0.5, () => {
        b.poem(23);
        label1.attach();
      });
      b.after(3, () => {
        label2.attach();
        bigWall.setTexture("24wall2");
      });
      b.after(8, () => {
        bigWall.destroy();
        if (wallImage === bigWall) wallImage = null;
      });
      b.tick((dt) => step(dt));
    }

    b.onDown((p: Pt) => {
      for (const brick of bricks) {
        if (brick.contains(p.x, p.y)) {
          touchX = p.x;
          touchY = p.y;
          touching = true;
          caught = brick;
        }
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
// 24. Ship — «Sea is blue and very deep.»
// ---------------------------------------------------------------------------
const ship: EnPoemSceneDef = {
  id: "ship",
  title: "Ship",
  titleEn: "Ship",
  titleRu: "Кораблик",
  framesKey: "ShipGameScene",
  build(b) {
    const { w, h, s } = b;
    const hp = (p: number) => (h * p) / 100;
    const wp = (p: number) => (w * p) / 100;

    b.img("backgroundNode", "25sky", { x: wp(50), y: hp(50), w, h, z: 1 });
    b.rect("seaNode", "blue", { x: wp(50), y: hp(27.5), w, h: hp(55), z: 2 });
    b.img("waveNode", "25Wave", { x: wp(50), y: hp(55), w: wp(110), h: wp(50), z: 3 });
    const shipY = [hp(65), hp(63), hp(68)][s];
    b.img("ship", "25ship", { x: wp(50), y: shipY, w: wp(50), h: wp(50), z: 2 });

    const fishSize = hp(15);
    const fishNodes = [
      b.img("fish1", "25fish1", { x: -hp(30), y: hp(11), w: fishSize, h: fishSize, z: 4.5, flipX: true }),
      b.img("fish2", "25fish2", { x: -hp(30), y: hp(20), w: fishSize, h: fishSize, z: 4.5 }),
      b.img("fish3", "25fish3", { x: -hp(50), y: hp(32), w: fishSize, h: fishSize, z: 4.5 }),
      b.img("fish4", "25fish4", { x: -hp(70), y: hp(41), w: fishSize, h: fishSize, z: 4.5, flipX: true }),
    ];
    const fishState = [
      { node: fishNodes[0], vx: (w + h * 0.4) / 8, y: hp(11) },
      { node: fishNodes[1], vx: (w + h * 0.4) / 6, y: hp(20) },
      { node: fishNodes[2], vx: (w + h * 0.55) / 9, y: hp(32) },
      { node: fishNodes[3], vx: (w + h * 0.8) / 7, y: hp(41) },
    ];
    const edgeL = -h * 0.3;
    const edgeR = w + h * 0.3;

    const cloud0 = b.img("cloudNode0", "smartClowd", { x: -hp(30), y: hp(94), w: hp(15), h: hp(6), z: 1.5 });
    const cloud1 = b.img("cloudNode1", "smartClowd2", { x: -hp(40), y: hp(87), w: hp(20), h: hp(8), z: 1.5 });
    const cloud2 = b.img("cloudNode2", "smartClowd3", { x: -hp(65), y: hp(79), w: hp(20), h: hp(8), z: 1.5 });
    const cloud3 = b.img("cloudNode3", "smartClowd", { x: wp(35), y: hp(70), w: hp(24), h: hp(10), z: 1.5 });
    const clouds = [
      { node: cloud0, vx: (w + h * 0.45) / 8 },
      { node: cloud1, vx: (w + h * 0.45) / 12 },
      { node: cloud2, vx: (w + h * 0.45) / 14 },
      { node: cloud3, vx: (w + h * 0.4) / 14 },
    ];

    const label1 = b.label("label1", "Sea is blue and very deep.", {
      x: wp(50),
      y: hp(87),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });
    const label2 = b.label("label2", "Lots of fish under the ship.", {
      x: wp(50),
      y: hp(81),
      fontSize: 28,
      color: "black",
      z: 7,
      hidden: true,
    });

    function step(dt: number) {
      for (const f of fishState) {
        let x = f.node.relX + f.vx * dt;
        if (x > edgeR) x = edgeL;
        if (x < edgeL) x = edgeR;
        f.node.setPos(x, f.y);
      }
      for (const c of clouds) {
        let x = c.node.relX + c.vx * dt;
        if (x > w + h * 0.25) x = -h * 0.15;
        c.node.setPos(x, c.node.relY);
      }
    }

    function restart() {
      standardRestart(b, [label1, label2], 24);
      b.tick((dt) => step(dt));
    }

    b.onDown(({ x, y }) => {
      if (label2.contains(x, y)) {
        restart();
        return;
      }
      for (const f of fishState) {
        if (f.node.contains(x, y)) {
          b.sfx("fishChange");
          f.vx = -f.vx;
          f.node.sx = -f.node.sx;
          break;
        }
      }
    });

    restart();
  },
};

export const EN_POEM_SCENES_3: EnPoemSceneDef[] = [
  cow,
  flowers,
  star,
  seasons,
  car,
  cake,
  wall,
  ship,
];
