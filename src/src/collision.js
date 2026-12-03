
export class Collision {
  constructor(blockedTiles = ["water", "stone"]) {
    this.blockedTiles = blockedTiles;
  }

  isBlocked(map, x, y) {
    const tileX = Math.floor(x / map.tileSize);
    const tileY = Math.floor(y / map.tileSize);

    if (
      tileX < 0 ||
      tileY < 0 ||
      tileX >= map.width ||
      tileY >= map.height
    ) {
      return true;
    }

    const index = tileY * map.width + tileX;
    const tile = map.tiles[index] || "grass";

    return this.blockedTiles.includes(tile);
  }

  canMove(map, x, y, width, height) {
    const points = [
      [x, y],
      [x + width - 1, y],
      [x, y + height - 1],
      [x + width - 1, y + height - 1]
    ];

    return points.every(
      ([px, py]) => !this.isBlocked(map, px, py)
    );
  }
}
