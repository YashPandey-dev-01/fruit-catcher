const r = require("raylib");

const create = (basketConfig) => {
  const { x, y, width, height, speed, color } = basketConfig;

  return { x, y, width, height, speed, color }
}

const isBasketInsideLeftEdge = (basketX) => {
  return basketX > 0
}

const isBasketInsideRightEdge = (basket) => {
  const screenWidth = r.GetScreenWidth();

  return basket.x + basket.width < screenWidth;
}

const update = (basket) => {
  if (r.IsKeyDown(r.KEY_LEFT) && isBasketInsideLeftEdge(basket.x)) {
    basket.x -= basket.speed;
  }

  if (r.IsKeyDown(r.KEY_RIGHT) && isBasketInsideRightEdge(basket)) {
    basket.x += basket.speed;
  }

  return basket;
}

const draw = (basket) => {
  const { x, y, width, height, color } = basket

  r.DrawRectangle(x, y, width, height, color);
}

module.exports = {
  create,
  draw,
  update
};