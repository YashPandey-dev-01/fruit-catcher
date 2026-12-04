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
  const game = { isOver: false, score: 0, lifes: 3 };
  const basket = BASKET.create(c.basket);
  const fruits = FRUITS.create(c.fruits);

  const backgroundTexture = r.LoadTexture("images/background.png");
  const basketTexture = r.LoadTexture("images/basket.png");

  return { game, basket, fruits, backgroundTexture, basketTexture };
}

const isInRange = (point1, point2, dim1, dim2) => {
  return point1 >= point2 && point1 + dim1 <= point2 + dim2
}

const isFruitInsideBasket = (basket, fruit) => {
  return isInRange(fruit.x, basket.x, fruit.width, basket.width) &&
    isInRange(fruit.y, basket.y, fruit.height, basket.height)
}

const removeFruit = (fruits, idx) => {
  fruits.splice(idx, 1);
  return fruits;
}

const gameLogics = function (game, basket, fruits) {
  const screenHeight = r.GetScreenHeight();

  for (let idx = 0; idx < fruits.length; idx++) {
    if (isFruitInsideBasket(basket, fruits[idx])) {
      fruits[idx].isPicked = true;
      game.score++;
      fruits = removeFruit(fruits, idx)
    }
  }

  if (fruits[0].y >= screenHeight) {
    fruits.shift();
    game.lifes--;
  }

  //game over logic
  // if (game.lifes <= 0) {
  //   game.isOver = true;
  // }
}

const update = function (world) {
  gameLogics(world.game, world.basket, world.fruits);

  if (world.game.isOver) {
    if (r.IsKeyPressed(r.KEY_R)) {
      Object.assign(world, initializeGame());
    }

    return;
  }

  world.basket = BASKET.update(world.basket);
  world.fruits = FRUITS.update(world.fruits, c.fruits);
}

const drawBackground = (texture) => {
  const source = { x: 0, y: 0, width: texture.width, height: texture.height };
  const destination = { x: 0, y: 0, width: c.screen.width, height: c.screen.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, source, destination, origin, 0, r.WHITE);
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  if (world.game.isOver) {
    // drawGameOver(world.game);
    r.EndDrawing();
    return;
  }

  drawBackground(world.backgroundTexture);
  FRUITS.draw(world.fruits);
  BASKET.draw(world.basket, world.basketTexture);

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