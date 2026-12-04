const r = require("raylib");
const c = require("./config.js");
const Basket = require("./basket.js");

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
  const basket = Basket.create(c.basket);

  return { game, basket };
}

const update = function (world) {
  // isGameOver(world);

  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }

    return;
  }

  world.basket = Basket.update(world.basket);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  if (world.game.isOver) {
    // drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

  Basket.draw(world.basket);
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