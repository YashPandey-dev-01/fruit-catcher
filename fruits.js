const r = require("raylib");

const append = (fruits, fruitsConfig) => {
  const { width } = fruitsConfig;
  const screenWidth = r.GetScreenWidth();
  const fruitsFreq = r.GetRandomValue(1, 3);

  for (let fruit = 0; fruit < fruitsFreq; fruit++) {
    const x = r.GetRandomValue(0, screenWidth - width);

    const yOfPrevFruit = fruits.at(-1).y;
    const yOffset = r.GetRandomValue(400, 100);
    const y = yOfPrevFruit - yOffset;

    fruits.push({ x, y, ...fruitsConfig });
  }

  return fruits;
}

const create = (fruitsConfig) => {
  const { width } = fruitsConfig;
  const screenWidth = r.GetScreenWidth();

  const x = r.GetRandomValue(0, screenWidth - width);
  const y = r.GetRandomValue(-10, -50);

  return [{ ...fruitsConfig, x, y }];
}

const draw = (fruits) => {
  for (const fruit of fruits) {
    r.DrawRectangle(fruit.x, fruit.y, fruit.width, fruit.height, fruit.color);
  }
}

const update = (fruits, fruitsConfig) => {
  const screenHeight = r.GetScreenHeight();

  for (const fruit of fruits) {
    fruit.y += fruit.speed;
  }

  if (fruits.at(-1).y >= 0) {
    fruits = append(fruits, fruitsConfig);
  }

  if (fruits[0].y >= screenHeight) {
    fruits.shift();
  }

  console.log(fruits.length);
  return fruits;
}

module.exports = {
  create,
  draw,
  update
};