
export class Player {
  constructor(x = 276, y = 145) {
    this.x = x;
    this.y = y;
    this.speed = 150;
    this.pixel = 6;
    this.direction = "down";
    this.moving = false;
    this.animationTime = 0;
    this.frame = 0;
  }

  update(delta, input, canvas, map = null, collision = null) {
    let dx = 0;
    let dy = 0;

    if (input.left) dx--;
    if (input.right) dx++;
    if (input.up) dy--;
    if (input.down) dy++;

    this.moving = dx !== 0 || dy !== 0;

    if (this.moving) {
      if (Math.abs(dx) > Math.abs(dy)) {
        this.direction = dx > 0 ? "right" : "left";
      } else {
        this.direction = dy > 0 ? "down" : "up";
      }

      const length = Math.hypot(dx, dy);
      const moveX = (dx / length) * this.speed * delta;
      const moveY = (dy / length) * this.speed * delta;

      const canMoveTo = (x, y) => {
        if (!map || !collision) return true;

        const offsetX = (canvas.width - map.width * map.tileSize) / 2;
        const offsetY = (canvas.height - map.height * map.tileSize) / 2;

        return collision.canMove(
          map,
          x - offsetX,
          y - offsetY,
          48,
          60
        );
      };

      if (canMoveTo(this.x + moveX, this.y)) {
        this.x += moveX;
      }

      if (canMoveTo(this.x, this.y + moveY)) {
        this.y += moveY;
      }

      this.animationTime += delta;

      if (this.animationTime >= 0.15) {
        this.frame = 1 - this.frame;
        this.animationTime = 0;
      }
    } else {
      this.frame = 0;
      this.animationTime = 0;
    }
  }

  draw(ctx) {
    const p = this.pixel;
    const x = this.x;
    const y = this.y;
    const step = this.moving ? this.frame * p : 0;

    ctx.fillStyle = "#29202b";
    ctx.fillRect(x + p, y, p * 6, p * 2);

    ctx.fillStyle = "#e8ad7c";
    ctx.fillRect(x + p, y + p * 2, p * 6, p * 3);

    ctx.fillStyle = "#211b24";

    if (this.direction !== "up") {
      if (this.direction === "left") {
        ctx.fillRect(x + p, y + p * 3, p, p);
      } else if (this.direction === "right") {
        ctx.fillRect(x + p * 6, y + p * 3, p, p);
      } else {
        ctx.fillRect(x + p * 2, y + p * 3, p, p);
        ctx.fillRect(x + p * 5, y + p * 3, p, p);
      }
    }

    ctx.fillStyle = "#2864b4";
    ctx.fillRect(x + p, y + p * 5, p * 6, p * 3);

    ctx.fillStyle = "#e8ad7c";
    ctx.fillRect(x, y + p * 5, p, p * 2);
    ctx.fillRect(x + p * 7, y + p * 5, p, p * 2);

    ctx.fillStyle = "#292b42";

    if (step === 0) {
      ctx.fillRect(x + p, y + p * 8, p * 2, p * 2);
      ctx.fillRect(x + p * 5, y + p * 8, p * 2, p * 2);
    } else {
      ctx.fillRect(x + p, y + p * 8, p * 2, p);
      ctx.fillRect(x + p * 5, y + p * 9, p * 2, p);
    }

    ctx.fillStyle = "#171923";
    ctx.fillRect(x + p, y + p * 10, p * 2, p);
    ctx.fillRect(x + p * 5, y + p * 10, p * 2, p);
  }
                         }
          
