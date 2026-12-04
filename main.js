const r = require("raylib");
const c = require("./config.js");
const BASKET = require("./basket.js");
const FRUITS = require("./fruits.js");

const setup = function () {
  const { width, height, title, FPS } = c.screen
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.SetTargetFPS(FPS);
}

const tearDown = function () {
  r.CloseWindow();
}

const initializeGame = function () {
  const game = { isOver: false };
  const basket = BASKET.create(c.basket);
  const fruits = FRUITS.create(c.fruits);

  return { game, basket, fruits };
}

const gameLogics = function (basket, fruits) {
  for (const fruit of fruits) {
    if ((fruit.x >= basket.x && fruit.x + fruit.width <= basket.x + basket.width) && (fruit.y >= basket.y && fruit.y + fruit.height <= basket.y + basket.height)) {
      console.log("hi");
    }
  }
}

const update = function (world) {
  gameLogics(world.basket, world.fruits);

  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }

    return;
  }

  world.basket = BASKET.update(world.basket);
  world.fruits = FRUITS.update(world.fruits, c.fruits);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  if (world.game.isOver) {
    // drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

  FRUITS.draw(world.fruits);
  BASKET.draw(world.basket);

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