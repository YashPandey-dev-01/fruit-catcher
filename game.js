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
    isInRange(fruit.y, basket.y, fruit.height, basket.height - 120)
  );
};

const removeFruit = (fruits, idx) => {
  fruits.splice(idx, 1);
  return fruits;
};

const update = function (game, basket, fruits, catchSound) {
  const screenHeight = r.GetScreenHeight();

  for (let idx = 0; idx < fruits.length; idx++) {
    if (isFruitInsideBasket(basket, fruits[idx])) {
      r.PlaySound(catchSound);
      fruits[idx].isPicked = true;
      fruits = removeFruit(fruits, idx);
      game.score++;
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
  r.DrawText("GAME OVER", 240, 400, 100, r.RED);
  r.DrawText("PRESS R TO RESTART", 280, 550, 40, r.BLACK);
  r.DrawText("PRESS Q TO QUIT", 320, 600, 40, r.BLACK);
}

const draw = (game) => {
  r.DrawText(`LIFE : ${game.lifes}`, 800, 15, 50, r.YELLOW);
  r.DrawText(`SCORE : ${game.score}`, 20, 15, 50, r.YELLOW);
  if (game.isOver) drawGameState()
};

module.exports = {
  create,
  draw,
  update,
};