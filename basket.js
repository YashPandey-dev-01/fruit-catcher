const r = require("raylib");
const { basket } = require("./config");

const create = (basketConfig) => {
  return {
    x: basketConfig.x,
    y: basketConfig.y,
    width: basketConfig.width,
    height: basketConfig.height,
    speed: basketConfig.speed,
    color: basketConfig.color
  }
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

  r.DrawRectangle(basket.x, basket.y, basket.width, basket.height, basket.color);
}

module.exports = {
  create,
  draw,
  update
};