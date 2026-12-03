
export class Camera {
  constructor(width, height) {
    this.x = 0;
    this.y = 0;
    this.width = width;
    this.height = height;
    this.smoothness = 5;
  }

  follow(target, map, delta) {
    const desiredX = target.x + 24 - this.width / 2;
    const desiredY = target.y + 30 - this.height / 2;

    const mapWidth = map.width * map.tileSize;
    const mapHeight = map.height * map.tileSize;

    const maxX = Math.max(0, mapWidth - this.width);
    const maxY = Math.max(0, mapHeight - this.height);

    const targetX = Math.max(0, Math.min(maxX, desiredX));
    const targetY = Math.max(0, Math.min(maxY, desiredY));

    const amount = 1 - Math.exp(-this.smoothness * delta);

    this.x += (targetX - this.x) * amount;
    this.y += (targetY - this.y) * amount;
  }

  begin(ctx) {
    ctx.save();
    ctx.translate(-this.x, -this.y);
  }

  end(ctx) {
    ctx.restore();
  }
}
