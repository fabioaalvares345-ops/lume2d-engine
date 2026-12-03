
export class Player {
  constructor(x = 276, y = 145) {
    this.x = x;
    this.y = y;
    this.speed = 150;
    this.pixel = 6;
  }

  update(delta, input, canvas) {
    let dx = 0;
    let dy = 0;

    if (input.left) dx--;
    if (input.right) dx++;
    if (input.up) dy--;
    if (input.down) dy++;

    // Evita movimento diagonal mais rápido
    const length = Math.hypot(dx, dy);

    if (length > 0) {
      dx /= length;
      dy /= length;
    }

    this.x += dx * this.speed * delta;
    this.y += dy * this.speed * delta;

    const size = 48;

    this.x = Math.max(
      0, Math.min(canvas.width - size, this.x)
    );

    this.y = Math.max(
      0, Math.min(canvas.height - 60, this.y)
    );
  }

  draw(ctx) {
    const sprite = [
      "..##SS##",
      ".#SSSSS#",
      ".#SSSSS#",
      "..#SSS#.",
      "...GG...",
      "..GGGG..",
      ".GGGGGG.",
      ".GGGGGG.",
      "...BB...",
      "..BBBB..",
      "..BB.BB.",
      "..DD.DD."
    ];

    const colors = {
      "#": "#252525",
      "S": "#f2b887",
      "G": "#35b96c",
      "B": "#3456a4",
      "D": "#333333"
    };

    for (let row = 0; row < sprite.length; row++) {
      for (let col = 0; col < sprite[row].length; col++) {
        const color = colors[sprite[row][col]];

        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(
            this.x + col * this.pixel,
            this.y + row * this.pixel,
            this.pixel,
            this.pixel
          );
        }
      }
    }
  }
            }
