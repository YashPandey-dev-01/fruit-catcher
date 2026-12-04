const r = require("raylib");

const append = (fruits, fruitsConfig, textures) => {
  const { width } = fruitsConfig;
  const screenWidth = r.GetScreenWidth();
  const fruitsFreq = r.GetRandomValue(1, 3);

  for (let fruit = 0; fruit < fruitsFreq; fruit++) {
    const x = r.GetRandomValue(0, screenWidth - width);

    const yOfPrevFruit = fruits.at(-1).y;
    const yOffset = r.GetRandomValue(400, 250);
    const y = yOfPrevFruit - yOffset;

    const textureIndex = r.GetRandomValue(0, textures.length - 1);
    const texture = textures[textureIndex];

    fruits.push({ x, y, ...fruitsConfig, texture });
  }

  return fruits;
}

const create = (fruitsConfig, textures) => {
  const { width } = fruitsConfig;
  const screenWidth = r.GetScreenWidth();

  const x = r.GetRandomValue(0, screenWidth - width);
  const y = r.GetRandomValue(-10, -50);

  const textureIndex = r.GetRandomValue(0, textures.length - 1);
  const texture = textures[textureIndex];

  return [{ ...fruitsConfig, x, y, texture }];
}

const draw = (fruits) => {
  for (const fruit of fruits) {
    const source = { x: 0, y: 0, width: fruit.texture.width, height: fruit.texture.height };
    const destination = { x: fruit.x, y: fruit.y, width: fruit.width, height: fruit.height };
    const origin = { x: 0, y: 0 };

    r.DrawTexturePro(fruit.texture, source, destination, origin, 0, r.WHITE);
  }
}

const update = (fruits, fruitsConfig, textures) => {
  for (const fruit of fruits) {
    fruit.y += fruit.speed;
  }

  if (fruits.at(-1).y >= 0) {
    fruits = append(fruits, fruitsConfig, textures);
  }

  return fruits;
}

module.exports = {
  create,
  draw,
  update
};