
export const player = {
  x: 80,
  y: 395,
  width: 30,
  height: 45,
  speed: 4,
  velocityX: 0,
  velocityY: 0,
  gravity: 0.6,
  jumpPower: -14,
  grounded: false,
  facing: 1,
  isDimming: false
};

const WORLD_WIDTH = 3000;
const CANVAS_HEIGHT = 500;

export function movePlayer(keys, platforms, options = {}) {
  const iceMode = Boolean(options.iceMode);
  const braking = Boolean(options.braking);

  const left = keys["ArrowLeft"] || keys["a"];
  const right = keys["ArrowRight"] || keys["d"];

  if (iceMode) {
    if (left) {
      player.velocityX -= 0.35;
      player.facing = -1;
    }

    if (right) {
      player.velocityX += 0.35;
      player.facing = 1;
    }

    if (!left && !right) {
      player.velocityX *= 0.96;
    }

    if (braking) {
      player.velocityX *= 0.55;
    }

    player.velocityX = Math.max(-5, Math.min(5, player.velocityX));
  } else {
    player.velocityX = 0;

    if (left) {
      player.velocityX = -player.speed;
      player.facing = -1;
    }

    if (right) {
      player.velocityX = player.speed;
      player.facing = 1;
    }
  }

  // Automatically detect the current world's width.
  // Sankranthi ground width is 4000; other stages remain unchanged.
  const detectedWorldWidth = platforms && platforms.length
    ? Math.max(
        WORLD_WIDTH,
        ...platforms.map(platform => platform.x + platform.width)
      )
    : WORLD_WIDTH;

  const worldWidth = options.worldWidth || detectedWorldWidth;

  player.x += player.velocityX;

  player.x = Math.max(
    0,
    Math.min(worldWidth - player.width, player.x)
  );

  const previousBottom = player.y + player.height;

  player.velocityY += player.gravity;
  player.y += player.velocityY;

  player.grounded = false;

  for (const platform of platforms) {
    const horizontalOverlap =
      player.x + player.width > platform.x &&
      player.x < platform.x + platform.width;

    const currentBottom = player.y + player.height;

    if (
      horizontalOverlap &&
      previousBottom <= platform.y + 8 &&
      currentBottom >= platform.y &&
      player.velocityY >= 0
    ) {
      player.y = platform.y - player.height;
      player.velocityY = 0;
      player.grounded = true;
    }
  }

  if (player.y + player.height >= CANVAS_HEIGHT - 60) {
    player.y = CANVAS_HEIGHT - 60 - player.height;
    player.velocityY = 0;
    player.grounded = true;
  }

  if (player.y < 0) {
    player.y = 0;
    player.velocityY = 0;
  }

  player.isDimming = Boolean(keys["Shift"]);
}

export function resetPlayer(x = 80, y = 395) {
  player.x = x;
  player.y = y;
  player.velocityX = 0;
  player.velocityY = 0;
  player.grounded = false;
  player.isDimming = false;
  player.facing = 1;
}
