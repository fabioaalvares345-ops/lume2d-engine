
export class TileMap {
  constructor(data) {
    this.name = data.name || "Mapa Lume2D";
    this.width = data.width || 12;
    this.height = data.height || 12;
    this.tiles = data.tiles || [];
    this.player = data.player || null;

    this.tileSize = 30;

    this.colors = {
      grass: "#75a94e",
      water: "#398bd1",
      earth: "#9b693f",
      stone: "#858585"
    };
  }

  draw(ctx, canvas) {
    const size = this.tileSize;

    const mapWidth = this.width * size;
    const mapHeight = this.height * size;

    const offsetX = (canvas.width - mapWidth) / 2;
    const offsetY = (canvas.height - mapHeight) / 2;

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const index = y * this.width + x;
        const tile = this.tiles[index] || "grass";

        ctx.fillStyle = this.colors[tile] || this.colors.grass;

        ctx.fillRect(
          offsetX + x * size,
          offsetY + y * size,
          size,
          size
        );

        ctx.strokeStyle = "rgba(0,0,0,0.12)";
        ctx.strokeRect(
          offsetX + x * size,
          offsetY + y * size,
          size,
          size
        );
      }
    }
  }

  getPlayerPosition(canvas) {
    if (!this.player) return null;

    const mapWidth = this.width * this.tileSize;
    const mapHeight = this.height * this.tileSize;

    const offsetX = (canvas.width - mapWidth) / 2;
    const offsetY = (canvas.height - mapHeight) / 2;

    return {
      x: offsetX + this.player.x * this.tileSize,
      y: offsetY + this.player.y * this.tileSize
    };
  }
        }
