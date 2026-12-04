const screen = {
  width: 1020,
  height: 1000,
  FPS: 60,
  title: "Fruit Catcher",
};

const basket = {
  x: 400,
  y: 780,
  width: 200,
  height: 170,
  speed: 10,
  color: { r: 200, g: 200, b: 100, a: 255 }
};

const fruits = {
  width: 40,
  height: 40,
  speed: 5,
  isPicked: false,
  color: { r: 200, g: 0, b: 255, a: 255 }
};

module.exports = {
  screen,
  basket,
  fruits,
};