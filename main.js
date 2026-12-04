const r = require("raylib");
const c = require("./config.js");
const BASKET = require("./basket.js");
const FRUITS = require("./fruits.js");
const GAME = require("./game.js");

const setup = function () {
  const { width, height, title, FPS } = c.screen;
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.InitAudioDevice();
  r.SetTargetFPS(FPS);
};

const tearDown = function () {
  r.CloseAudioDevice();
  r.CloseWindow();
}

const initializeGame = function () {
  const backgroundTexture = r.LoadTexture("images/background.png");
  const basketTexture = r.LoadTexture("images/basket.png");
  const fruitTextures = [
    r.LoadTexture("images/apple.png"),
    r.LoadTexture("images/mango.png"),
    r.LoadTexture("images/orange.png"),
    r.LoadTexture("images/pineapple.png"),
    r.LoadTexture("images/strawberry.png"),
    r.LoadTexture("images/watermelon.png"),
  ]
  const catchSound = r.LoadSound("sound.wav");

  const basket = BASKET.create(c.basket, basketTexture);
  const fruits = FRUITS.create(c.fruits, fruitTextures);
  const game = GAME.create();

  return { game, basket, fruits, backgroundTexture, basketTexture, fruitTextures, catchSound };
}

const update = function (world) {
  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }

    return;
  }

  world.game = GAME.update(world.game, world.basket, world.fruits, world.catchSound);
  world.basket = BASKET.update(world.basket);
  world.fruits = FRUITS.update(world.fruits, c.fruits, world.fruitTextures);
};

const drawBackground = (texture) => {
  const source = { x: 0, y: 0, width: texture.width - 150, height: texture.height };
  const destination = { x: 0, y: 0, width: c.screen.width, height: c.screen.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, source, destination, origin, 0, r.WHITE);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawBackground(world.backgroundTexture);
  BASKET.draw(world.basket, world.basketTexture);
  FRUITS.draw(world.fruits);
  GAME.draw(world.game);

  r.EndDrawing();
}

const loop = function (world) {
  while (!r.WindowShouldClose()) {
    if (r.IsKeyPressed(r.KEY_Q)) {
      return;
    }

    update(world);
    draw(world);
  }
}

const sketch = function () {
  const world = initializeGame();
  loop(world);

  return world;
}

const main = function () {
  setup();
  sketch();
  tearDown();
}

main();