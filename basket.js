const r = require("raylib");

const create = (basketConfig) => {
  return basketConfig;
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

const draw = (basket, texture) => {
  const source = { x: 40, y: 40, width: texture.width - 70, height: texture.height - 70 };
  const destination = { x: basket.x, y: basket.y, width: basket.width, height: basket.height };
  const origin = { x: 0, y: 0 };

  r.DrawTexturePro(texture, source, destination, origin, 0, r.WHITE);
}

module.exports = {
  create,
  draw,
  update
};