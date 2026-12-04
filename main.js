const r = require("raylib");
const c = require("./config.js");

const setup = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(c.screen.width, c.screen.height, c.scree.title);
  r.SetTargetFPS(c.screen.fps);
}

const tearDown = function () {
  r.CloseWindow();
}

const initializeGame = function () {
  const game = { isOver: false };

  return { game };
}

const update = function (world) {
  // isGameOver(world);

  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }

    return;
  }
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(c.colorPalette.background);

  if (world.game.isOver) {
    // drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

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