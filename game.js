const r = require("raylib");

const create = () => {
  return { isOver: false, score: 0, lifes: 3 };
};

const isInRange = (point1, point2, dim1, dim2) => {
  return point1 >= point2 && point1 + dim1 <= point2 + dim2;
};

const isFruitInsideBasket = (basket, fruit) => {
  return (
    isInRange(fruit.x, basket.x, fruit.width, basket.width) &&
    isInRange(fruit.y, basket.y, fruit.height, basket.height)
  );
};

const removeFruit = (fruits, idx) => {
  fruits.splice(idx, 1);
  return fruits;
};

const update = function (game, basket, fruits) {
  const screenHeight = r.GetScreenHeight();

  for (let idx = 0; idx < fruits.length; idx++) {
    if (isFruitInsideBasket(basket, fruits[idx])) {
      fruits[idx].isPicked = true;
      game.score++;
      fruits = removeFruit(fruits, idx);
    }
  }

  if (fruits[0].y >= screenHeight) {
    fruits.shift();
    game.lifes--;
  }

  if (game.lifes <= 0) {
    game.isOver = true;
  }

  return game;
};

const drawGameState = () => {
  r.DrawText("GAMEOVER", 200, 400, 100, r.RED);
  r.DrawText("PRESS R TO RESTART", 240, 550, 40, r.BLACK);
  r.DrawText("PRESS Q TO QUIT", 270, 600, 40, r.BLACK);
}

const draw = (game) => {
  r.DrawText(`LIFE :${game.lifes}`, 800, 10, 50, r.YELLOW);
  r.DrawText(`SCORE :${game.score}`, 30, 10, 50, r.YELLOW);
  if (game.isOver) drawGameState()
};

module.exports = {
  create,
  draw,
  update,
};