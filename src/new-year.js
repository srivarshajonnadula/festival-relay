
export const NEW_YEAR_WORLD_WIDTH = 3000;

// ----------------------------------
// FLOATING PLATFORMS + ROOFTOPS
// ----------------------------------

export const newYearPlatforms = [
  // Main ground
  { x: 0, y: 440, width: 3000, height: 60 },

  // Rooftops
  { x: 280, y: 365, width: 160, height: 18 },
  { x: 720, y: 320, width: 160, height: 18 },
  { x: 1150, y: 365, width: 180, height: 18 },
  { x: 1580, y: 315, width: 160, height: 18 },
  { x: 2050, y: 365, width: 180, height: 18 },
  { x: 2500, y: 320, width: 180, height: 18 },

  // Cloud platforms
  { x: 500, y: 275, width: 115, height: 16, type: "cloud" },
  { x: 1000, y: 255, width: 120, height: 16, type: "cloud" },
  { x: 1450, y: 245, width: 120, height: 16, type: "cloud" },
  { x: 1900, y: 265, width: 120, height: 16, type: "cloud" },
  { x: 2370, y: 250, width: 120, height: 16, type: "cloud" }
];

// Moving floating platforms
export const movingPlatforms = [
  {
    x: 390, y: 310, width: 105, height: 16,
    startX: 390, startY: 310,
    rangeX: 65, rangeY: 35,
    speed: 0.8, directionX: 1, directionY: 1
  },
  {
    x: 880, y: 290, width: 105, height: 16,
    startX: 880, startY: 290,
    rangeX: 55, rangeY: 40,
    speed: 0.7, directionX: -1, directionY: 1
  },
  {
    x: 1740, y: 290, width: 110, height: 16,
    startX: 1740, startY: 290,
    rangeX: 70, rangeY: 35,
    speed: 0.9, directionX: 1, directionY: -1
  },
  {
    x: 2250, y: 300, width: 110, height: 16,
    startX: 2250, startY: 300,
    rangeX: 60, rangeY: 35,
    speed: 0.8, directionX: -1, directionY: 1
  }
];

// ----------------------------------
// COLLECTIBLE LANTERNS
// ----------------------------------

export const newYearLanterns = [
  { x: 550, y: 225, collected: false },
  { x: 1050, y: 205, collected: false },
  { x: 1500, y: 195, collected: false },
  { x: 1950, y: 215, collected: false },
  { x: 2420, y: 200, collected: false }
];

let lanternCount = 0;
let jumpBoosts = 0;

// ----------------------------------
// BLUE CRYSTAL + GOLDEN PORTAL
// ----------------------------------

export const newYearCrystal = {
  x: 2700,
  y: 355,
  width: 48,
  height: 75,
  activated: false
};

export const celebrationPortal = {
  x: 2860,
  y: 300,
  width: 90,
  height: 140,
  opened: false
};

// ----------------------------------
// CLOCK TOWER
// ----------------------------------

let countdownClock = 0;
let midnightReached = false;

const MIDNIGHT_DELAY = 180;

// ----------------------------------
// MOVING OBSTACLES
// ----------------------------------

const shadowOrbs = [
  {
    x: 650, y: 385,
    minX: 580, maxX: 820,
    speed: 1.3, direction: 1
  },
  {
    x: 1350, y: 380,
    minX: 1280, maxX: 1510,
    speed: 1.5, direction: -1
  },
  {
    x: 2150, y: 380,
    minX: 2080, maxX: 2350,
    speed: 1.4, direction: 1
  }
];

const magicStars = [
  {
    x: 930, y: 220,
    centerX: 930, centerY: 220,
    range: 45, angle: 0, speed: 0.025
  },
  {
    x: 1800, y: 205,
    centerX: 1800, centerY: 205,
    range: 40, angle: 1, speed: 0.03
  },
  {
    x: 2600, y: 215,
    centerX: 2600, centerY: 215,
    range: 45, angle: 2, speed: 0.025
  }
];

let obstacleCooldown = 0;

// ----------------------------------
// BACKGROUND ANIMATION
// ----------------------------------

const stars = Array.from({ length: 100 }, (_, i) => ({
  x: (i * 137) % NEW_YEAR_WORLD_WIDTH,
  y: 20 + (i * 53) % 220,
  size: 1 + (i % 3),
  phase: i
}));

const confetti = Array.from({ length: 100 }, (_, i) => ({
  x: (i * 83) % 900,
  y: (i * 47) % 500,
  speed: 1 + (i % 4) * 0.5,
  size: 3 + (i % 4),
  color: ["#ff5c8a", "#ffd166", "#75eaff", "#a78bfa", "#80ed99"][i % 5]
}));

let celebrationStarted = false;

// ----------------------------------
// RESET NEW YEAR
// ----------------------------------

export function resetNewYear() {
  newYearLanterns.forEach(lantern => {
    lantern.collected = false;
  });

  lanternCount = 0;
  jumpBoosts = 0;

  newYearCrystal.activated = false;
  celebrationPortal.opened = false;

  countdownClock = 0;
  midnightReached = false;
  celebrationStarted = false;

  obstacleCooldown = 0;

  movingPlatforms.forEach(platform => {
    platform.x = platform.startX;
    platform.y = platform.startY;
    platform.directionX = 1;
    platform.directionY = 1;
  });

  shadowOrbs[1].x = 1350;
  shadowOrbs[1].direction = -1;

  shadowOrbs[0].x = 650;
  shadowOrbs[0].direction = 1;

  shadowOrbs[2].x = 2150;
  shadowOrbs[2].direction = 1;

  magicStars.forEach(star => {
    star.angle = 0;
  });
}

// ----------------------------------
// COLLISION PLATFORMS
// ----------------------------------

export function getNewYearCollisionPlatforms() {
  return [
    ...newYearPlatforms,
    ...movingPlatforms
  ];
}

// ----------------------------------
// COLLECT LANTERNS
// ----------------------------------

export function collectNewYearLanterns(player) {
  let collectedNow = false;

  newYearLanterns.forEach(lantern => {
    if (lantern.collected) return;

    const dx =
      player.x + player.width / 2 - lantern.x;

    const dy =
      player.y + player.height / 2 - lantern.y;

    if (Math.abs(dx) < 35 && Math.abs(dy) < 40) {
      lantern.collected = true;
      lanternCount++;
      jumpBoosts += 2;
      collectedNow = true;
    }
  });

  return collectedNow;
}

export function getNewYearLanternCount() {
  return lanternCount;
}

export function getNewYearJumpBoosts() {
  return jumpBoosts;
}

export function consumeNewYearJumpBoost() {
  if (jumpBoosts <= 0) return false;

  jumpBoosts--;
  return true;
}

// ----------------------------------
// UPDATE PLATFORMS + OBSTACLES
// ----------------------------------

export function updateNewYear(delta = 1) {
  movingPlatforms.forEach(platform => {
    platform.x +=
      platform.speed * platform.directionX * delta;

    platform.y +=
      platform.speed * platform.directionY * delta * 0.65;

    if (
      platform.x > platform.startX + platform.rangeX ||
      platform.x < platform.startX - platform.rangeX
    ) {
      platform.directionX *= -1;
    }

    if (
      platform.y > platform.startY + platform.rangeY ||
      platform.y < platform.startY - platform.rangeY
    ) {
      platform.directionY *= -1;
    }
  });

  shadowOrbs.forEach(orb => {
    orb.x += orb.speed * orb.direction * delta;

    if (orb.x >= orb.maxX) {
      orb.x = orb.maxX;
      orb.direction = -1;
    }

    if (orb.x <= orb.minX) {
      orb.x = orb.minX;
      orb.direction = 1;
    }
  });

  magicStars.forEach(star => {
    star.angle += star.speed * delta;

    star.x =
      star.centerX + Math.cos(star.angle) * star.range;

    star.y =
      star.centerY + Math.sin(star.angle) * star.range;
  });

  if (obstacleCooldown > 0) {
    obstacleCooldown -= delta;
  }

  if (newYearCrystal.activated && !midnightReached) {
    countdownClock += delta;

    if (countdownClock >= MIDNIGHT_DELAY) {
      midnightReached = true;
      celebrationStarted = true;
    }
  }

  if (celebrationStarted) {
    confetti.forEach(piece => {
      piece.y += piece.speed * delta;

      if (piece.y > 510) {
        piece.y = -10;
        piece.x = (piece.x + 173) % 900;
      }
    });
  }
}

// ----------------------------------
// OBSTACLE COLLISION
// ----------------------------------

export function checkNewYearObstacleCollision(player) {
  if (obstacleCooldown > 0) return false;

  const playerCenterX = player.x + player.width / 2;
  const playerCenterY = player.y + player.height / 2;

  const obstacles = [
    ...shadowOrbs.map(orb => ({
      x: orb.x,
      y: orb.y,
      radius: 18
    })),
    ...magicStars.map(star => ({
      x: star.x,
      y: star.y,
      radius: 13
    }))
  ];

  for (const obstacle of obstacles) {
    const dx = Math.abs(playerCenterX - obstacle.x);
    const dy = Math.abs(playerCenterY - obstacle.y);

    if (dx < obstacle.radius + 17 && dy < obstacle.radius + 20) {
      player.x = Math.max(0, player.x - 85);
      player.velocityX = 0;
      player.velocityY = 0;

      obstacleCooldown = 75;

      return true;
    }
  }

  return false;
}

// ----------------------------------
// CRYSTAL ACTIVATION
// ----------------------------------

export function updateNewYearCrystal(player) {
  if (newYearCrystal.activated) return false;

  const touching =
    player.x + player.width > newYearCrystal.x &&
    player.x < newYearCrystal.x + newYearCrystal.width &&
    player.y + player.height > newYearCrystal.y &&
    player.y < newYearCrystal.y + newYearCrystal.height;

  if (touching) {
    newYearCrystal.activated = true;
    celebrationPortal.opened = true;
    return true;
  }

  return false;
}

export function isMidnightReached() {
  return midnightReached;
}

// ----------------------------------
// FINAL PORTAL COMPLETION
// ----------------------------------

export function isNewYearComplete(player) {
  if (!midnightReached || !celebrationPortal.opened) {
    return false;
  }

  const touching =
    player.x + player.width > celebrationPortal.x &&
    player.x < celebrationPortal.x + celebrationPortal.width &&
    player.y + player.height > celebrationPortal.y &&
    player.y < celebrationPortal.y + celebrationPortal.height;

  return touching;
}

// ----------------------------------
// BACKGROUND DRAWING
// ----------------------------------

export function drawNewYearBackground(ctx, cameraX) {
  const sky = ctx.createLinearGradient(0, 0, 0, 500);

  sky.addColorStop(0, "#090d35");
  sky.addColorStop(0.45, "#24145c");
  sky.addColorStop(1, "#46246f");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 900, 500);

  // Magical moon
  ctx.save();

  ctx.shadowColor = "#a9d9ff";
  ctx.shadowBlur = 40;
  ctx.fillStyle = "#e0f1ff";

  ctx.beginPath();
  ctx.arc(750, 85, 38, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Stars
  stars.forEach(star => {
    const screenX = star.x - cameraX * 0.2;

    if (screenX < 0 || screenX > 900) return;

    ctx.globalAlpha =
      0.5 + Math.sin(Date.now() / 400 + star.phase) * 0.4;

    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.arc(screenX, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;

  // Colourful city buildings
  const buildingColors = [
    "#6d347c",
    "#126d82",
    "#9c4269",
    "#9b6630",
    "#28704d"
  ];

  for (let i = 0; i < 30; i++) {
    const worldX = i * 115;
    const screenX = worldX - cameraX * 0.45;

    if (screenX < -130 || screenX > 1000) continue;

    const height = 95 + (i % 5) * 20;
    const color = buildingColors[i % buildingColors.length];

    ctx.fillStyle = color;

    ctx.fillRect(
      screenX,
      440 - height,
      95,
      height
    );

    // Building roof
    ctx.fillStyle = "#f4a8ff";

    ctx.fillRect(
      screenX + 8,
      440 - height - 5,
      79,
      5
    );

    // Windows
    for (let wx = 15; wx < 85; wx += 25) {
      for (let wy = 15; wy < height - 10; wy += 28) {
        ctx.fillStyle =
          (i + wx + wy) % 3 === 0
            ? "#ffe48a"
            : "#8ceaff";

        ctx.fillRect(
          screenX + wx,
          440 - height + wy,
          9,
          13
        );
      }
    }
  }
}

// ----------------------------------
// CLOCK TOWER
// ----------------------------------

export function drawNewYearClockTower(ctx, cameraX) {
  const x = 1450 - cameraX * 0.5;

  if (x < -120 || x > 1020) return;

  ctx.save();

  ctx.fillStyle = "#46326e";
  ctx.fillRect(x, 190, 90, 250);

  ctx.fillStyle = "#c49bff";

  ctx.beginPath();
  ctx.moveTo(x - 10, 190);
  ctx.lineTo(x + 45, 125);
  ctx.lineTo(x + 100, 190);
  ctx.closePath();
  ctx.fill();

  // Clock face
  ctx.shadowColor = "#ffe69a";
  ctx.shadowBlur = 20;
  ctx.fillStyle = "#fff3c4";

  ctx.beginPath();
  ctx.arc(x + 45, 220, 31, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;

  ctx.strokeStyle = "#65418c";
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.arc(x + 45, 220, 25, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#37204e";
  ctx.lineWidth = 3;

  // 11:59 hands
  if (!midnightReached) {
    ctx.beginPath();
    ctx.moveTo(x + 45, 220);
    ctx.lineTo(x + 37, 199);
    ctx.moveTo(x + 45, 220);
    ctx.lineTo(x + 68, 220);
    ctx.stroke();
  } else {
    // 12:00 hands
    ctx.beginPath();
    ctx.moveTo(x + 45, 220);
    ctx.lineTo(x + 45, 196);
    ctx.moveTo(x + 45, 220);
    ctx.lineTo(x + 45, 196);
    ctx.stroke();
  }

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 15px Arial";
  ctx.textAlign = "center";

  ctx.fillText(
    midnightReached ? "12:00" : "11:59",
    x + 45,
    275
  );

  ctx.restore();
}

// ----------------------------------
// FLOATING LANTERNS DRAWING
// ----------------------------------

export function drawNewYearLanterns(ctx, cameraX) {
  newYearLanterns.forEach(lantern => {
    if (lantern.collected) return;

    const x = lantern.x - cameraX;

    if (x < -40 || x > 940) return;

    ctx.save();

    ctx.shadowColor = "#ffd166";
    ctx.shadowBlur = 22;

    ctx.fillStyle = "#ffbd59";

    ctx.beginPath();
    ctx.moveTo(x - 12, lantern.y - 12);
    ctx.lineTo(x + 12, lantern.y - 12);
    ctx.lineTo(x + 9, lantern.y + 17);
    ctx.lineTo(x - 9, lantern.y + 17);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fff5bd";
    ctx.fillRect(x - 3, lantern.y - 8, 6, 19);

    ctx.strokeStyle = "#fff0bb";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(x - 7, lantern.y - 12);
    ctx.lineTo(x, lantern.y - 20);
    ctx.lineTo(x + 7, lantern.y - 12);
    ctx.stroke();

    ctx.restore();
  });
}

// ----------------------------------
// FLOATING PLATFORMS DRAWING
// ----------------------------------

export function drawNewYearPlatforms(ctx, cameraX) {
  const allPlatforms = [
    ...newYearPlatforms,
    ...movingPlatforms
  ];

  allPlatforms.forEach(platform => {
    const x = platform.x - cameraX;

    if (x + platform.width < 0 || x > 900) return;

    ctx.save();

    if (platform.type === "cloud") {
      ctx.shadowColor = "#b8eaff";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#e8f5ff";

      ctx.beginPath();
      ctx.ellipse(
        x + platform.width / 2,
        platform.y + 5,
        platform.width / 2,
        12,
        0, 0, Math.PI * 2
      );
      ctx.fill();
    } else {
      ctx.shadowColor = "#55dfff";
      ctx.shadowBlur = 16;
      ctx.fillStyle = "#287fbd";

      ctx.fillRect(
        x,
        platform.y,
        platform.width,
        platform.height
      );

      ctx.fillStyle = "#a8f0ff";

      ctx.fillRect(
        x,
        platform.y,
        platform.width,
        4
      );
    }

    ctx.restore();
  });
}

// ----------------------------------
// MAGIC STARS + SHADOW ORBS DRAWING
// ----------------------------------

export function drawNewYearObstacles(ctx, cameraX) {
  // Shadow orbs
  shadowOrbs.forEach(orb => {
    const x = orb.x - cameraX;

    if (x < -40 || x > 940) return;

    ctx.save();

    ctx.shadowColor = "#b14bff";
    ctx.shadowBlur = 22;
    ctx.fillStyle = "#30204f";

    ctx.beginPath();
    ctx.arc(x, orb.y, 18, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#c58aff";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();
  });

  // Moving magical stars
  magicStars.forEach(star => {
    const x = star.x - cameraX;

    if (x < -40 || x > 940) return;

    ctx.save();

    ctx.translate(x, star.y);
    ctx.rotate(Date.now() / 500);

    ctx.shadowColor = "#ffe27a";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#ffe27a";

    ctx.beginPath();

    for (let i = 0; i < 10; i++) {
      const radius = i % 2 === 0 ? 15 : 7;
      const angle = (Math.PI * 2 * i) / 10;

      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;

      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }

    ctx.closePath();
    ctx.fill();

    ctx.restore();
  });
}

// ----------------------------------
// BLUE CRYSTAL DRAWING
// ----------------------------------

export function drawNewYearCrystal(ctx, cameraX) {
  const x = newYearCrystal.x - cameraX;

  if (x < -70 || x > 970) return;

  ctx.save();

  ctx.shadowColor = "#43dfff";
  ctx.shadowBlur = newYearCrystal.activated ? 40 : 22;

  ctx.fillStyle = newYearCrystal.activated
    ? "#b7f7ff"
    : "#298fd9";

  ctx.beginPath();
  ctx.moveTo(x + 24, newYearCrystal.y);
  ctx.lineTo(x + 47, newYearCrystal.y + 25);
  ctx.lineTo(x + 24, newYearCrystal.y + 75);
  ctx.lineTo(x + 1, newYearCrystal.y + 25);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#d6faff";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 12px Arial";
  ctx.textAlign = "center";

  ctx.fillText(
    newYearCrystal.activated ? "CRYSTAL POWERED!" : "BLUE CRYSTAL",
    x + 24,
    newYearCrystal.y + 95
  );
}

// ----------------------------------
// GOLDEN PORTAL DRAWING
// ----------------------------------

export function drawNewYearPortal(ctx, cameraX) {
  if (!celebrationPortal.opened) return;

  const x = celebrationPortal.x - cameraX;

  if (x < -120 || x > 1020) return;

  ctx.save();

  ctx.shadowColor = "#ffd166";
  ctx.shadowBlur = 30;

  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 12;

  ctx.beginPath();
  ctx.ellipse(
    x + 45,
    celebrationPortal.y + 70,
    42,
    68,
    0,
    0,
    Math.PI * 2
  );
  ctx.stroke();

  ctx.shadowColor = "#ffffff";
  ctx.shadowBlur = 30;
  ctx.fillStyle = "rgba(255,255,255,0.8)";

  ctx.beginPath();
  ctx.ellipse(
    x + 45,
    celebrationPortal.y + 70,
    32,
    57,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.restore();

  ctx.fillStyle = "#ffe9a8";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "center";

  ctx.fillText(
    midnightReached ? "ENTER MIDNIGHT!" : "PORTAL OPEN",
    x + 45,
    celebrationPortal.y + 155
  );
}

// ----------------------------------
// CONFETTI DRAWING
// ----------------------------------

export function drawNewYearConfetti(ctx) {
  if (!celebrationStarted) return;

  ctx.save();

  confetti.forEach(piece => {
    ctx.fillStyle = piece.color;

    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.y / 15);

    ctx.fillRect(
      0,
      0,
      piece.size,
      piece.size * 2
    );

    ctx.restore();
  });

  ctx.restore();
}

// ----------------------------------
// CELEBRATION STATUS
// ----------------------------------

export function isNewYearCelebrationStarted() {
  return celebrationStarted;
}
