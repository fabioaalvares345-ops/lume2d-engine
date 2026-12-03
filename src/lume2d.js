
export class Lume2D {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.running = false;
    this.lastTime = 0;
  }

  clear(color = "#202020") {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(
      0, 0,
      this.canvas.width,
      this.canvas.height
    );
  }

  drawSprite(image, x, y, width, height) {
    this.ctx.drawImage(
      image, x, y, width, height
    );
  }

  start(update) {
    if (this.running) return;

    this.running = true;

    const loop = (time) => {
      if (!this.running) return;

      const delta = this.lastTime
        ? (time - this.lastTime) / 1000
        : 0;

      this.lastTime = time;

      update(delta, this);

      requestAnimationFrame(loop);
    };

    requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    this.lastTime = 0;
  }
      }
