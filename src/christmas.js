
export const CHRISTMAS_WORLD_WIDTH = 3000;

export const christmasPlatforms = [
  { x: 0, y: 440, width: 3000, height: 60 },
  { x: 300, y: 365, width: 160, height: 18 },
  { x: 590, y: 310, width: 170, height: 18 },
  { x: 900, y: 365, width: 180, height: 18 },
  { x: 1210, y: 305, width: 170, height: 18 },
  { x: 1530, y: 355, width: 180, height: 18 },
  { x: 1850, y: 300, width: 170, height: 18 },
  { x: 2160, y: 355, width: 180, height: 18 },
  { x: 2470, y: 310, width: 170, height: 18 }
];

export const movingPlatform = {
  x: 1380, y: 365, width: 115, height: 16,
  startY: 365, range: 65, speed: 0.8, direction: 1
};

export const crumblingPlatforms = [
  { x: 440, y: 335, width: 105, height: 16 },
  { x: 1080, y: 330, width: 110, height: 16 },
  { x: 1740, y: 320, width: 105, height: 16 },
  { x: 2310, y: 325, width: 110, height: 16 }
];

export const gifts = [
  { x: 690, y: 265, collected: false, color: "#ff5c8a" },
  { x: 1600, y: 310, collected: false, color: "#ffd166" },
  { x: 2530, y: 265, collected: false, color: "#80ed99" }
];

export const christmasTree = {
  x: 2800, y: 285, width: 100, height: 155
};

export const snowDrifts = [
  { x: 500, width: 90 },
  { x: 1120, width: 95 },
  { x: 1780, width: 100 },
  { x: 2350, width: 95 }
];

export const iceSpikes = [
  { x: 820, y: 420, width: 35, height: 20 },
  { x: 2050, y: 420, width: 40, height: 20 }
];

const snowflakes = Array.from({ length: 90 }, (_, i) => ({
  x: (i * 97) % 900,
  y: (i * 53) % 500,
  size: 1 + (i % 4),
  speed: 0.6 + (i % 5) * 0.25
}));

let snowstormClock = 0;
const CRUMBLE_TIME = 75;

export function resetCrumblingPlatforms() {
  crumblingPlatforms.forEach(platform => {
    platform.status = "stable";
    platform.timer = 0;
    platform.broken = false;
  });
}

export function resetChristmas() {
  gifts.forEach(gift => gift.collected = false);

  movingPlatform.y = movingPlatform.startY;
  movingPlatform.direction = 1;

  snowstormClock = 0;
  resetCrumblingPlatforms();
}

export function getChristmasCollisionPlatforms() {
  return [
    ...christmasPlatforms,
    movingPlatform,
    ...crumblingPlatforms.filter(platform => !platform.broken)
  ];
}

export function updateCrumblingPlatforms(player, delta = 1) {
  crumblingPlatforms.forEach(platform => {
    if (platform.broken) return;

    const overlaps =
      player.x + player.width > platform.x &&
      player.x < platform.x + platform.width;

    const standing =
      player.grounded &&
      overlaps &&
      player.y + player.height >= platform.y - 3 &&
      player.y + player.height <= platform.y + 8;

    if (standing && platform.status === "stable") {
      platform.status = "warning";
      platform.timer = CRUMBLE_TIME;
    }

    if (platform.status === "warning") {
      platform.timer -= delta;

      if (platform.timer <= 0) {
        platform.status = "broken";
        platform.broken = true;
      }
    }
  });
}

export function isSnowstormActive() {
  return snowstormClock % 1100 > 780;
}

export function updateChristmas(delta = 1) {
  snowstormClock += delta;

  movingPlatform.y +=
    movingPlatform.speed * movingPlatform.direction * delta;

  if (movingPlatform.y > movingPlatform.startY + movingPlatform.range) {
    movingPlatform.y = movingPlatform.startY + movingPlatform.range;
    movingPlatform.direction = -1;
  }

  if (movingPlatform.y < movingPlatform.startY - movingPlatform.range) {
    movingPlatform.y = movingPlatform.startY - movingPlatform.range;
    movingPlatform.direction = 1;
  }

  snowflakes.forEach(snow => {
    snow.y += snow.speed * delta;
    snow.x -= 0.25 * delta;

    if (snow.y > 510) {
      snow.y = -10;
      snow.x = (snow.x + 900) % 900;
    }

    if (snow.x < -10) snow.x = 910;
  });
}

export function collectChristmasGifts(player) {
  let collectedNow = false;

  gifts.forEach(gift => {
    if (gift.collected) return;

    const dx = player.x + player.width / 2 - gift.x;
    const dy = player.y + player.height / 2 - gift.y;

    if (Math.abs(dx) < 35 && Math.abs(dy) < 45) {
      gift.collected = true;
      collectedNow = true;
    }
  });

  return collectedNow;
}

export function getGiftCount() {
  return gifts.filter(gift => gift.collected).length;
}

export function isChristmasComplete(player) {
  return getGiftCount() === 3 &&
    player.x + player.width > christmasTree.x;
}

export function drawChristmasBackground(ctx, cameraX) {
  const sky = ctx.createLinearGradient(0, 0, 0, 500);
  sky.addColorStop(0, "#07142e");
  sky.addColorStop(0.55, "#132b50");
  sky.addColorStop(1, "#456b91");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 900, 500);

  const time = Date.now() / 1000;

  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.strokeStyle = ["#54ffc8", "#65d9ff", "#bd8aff"][i];
    ctx.lineWidth = 35;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 35;

    ctx.beginPath();

    for (let x = -20; x <= 930; x += 12) {
      const y = 105 + i * 35 +
        Math.sin(x / 105 + time * 0.5 + i) * 28 +
        Math.sin(x / 65 + time * 0.3) * 12;

      if (x === -20) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.shadowColor = "#d8efff";
  ctx.shadowBlur = 30;
  ctx.fillStyle = "#e9f4ff";
  ctx.beginPath();
  ctx.arc(755, 85, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i < 65; i++) {
    const x = (i * 139) % 3000 - cameraX * 0.25;
    const y = 20 + (i * 47) % 210;

    if (x < 0 || x > 900) continue;

    ctx.fillStyle = i % 3 === 0 ? "#b9f5ff" : "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, i % 4 === 0 ? 2 : 1, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 24; i++) {
    const x = i * 145 - cameraX * 0.45;
    if (x < -80 || x > 980) continue;

    const h = 90 + (i % 4) * 18;

    ctx.fillStyle = "#102d42";
    ctx.beginPath();
    ctx.moveTo(x, 440 - h);
    ctx.lineTo(x - 45, 440);
    ctx.lineTo(x + 45, 440);
    ctx.closePath();
    ctx.fill();
  }
}

function drawPineTree(ctx, x, groundY, scale = 1, lights = true) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  ctx.fillStyle = "#563c31";
  ctx.fillRect(-6, -30, 12, 30);

  for (let i = 0; i < 3; i++) {
    const top = -115 + i * 32;

    ctx.fillStyle = ["#07553f", "#08704d", "#0b8058"][i];
    ctx.beginPath();
    ctx.moveTo(0, top);
    ctx.lineTo(-42 + i * 5, top + 65);
    ctx.lineTo(42 - i * 5, top + 65);
    ctx.closePath();
    ctx.fill();
  }

  if (lights) {
    const colors = ["#ffdf70", "#ff6b8a", "#75eaff", "#c59aff"];

    for (let i = 0; i < 9; i++) {
      const y = -85 + i * 8;
      const xOffset = Math.sin(i * 2.3) * (22 - i);

      ctx.fillStyle = colors[i % colors.length];
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(xOffset, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fff3b0";
  ctx.beginPath();
  ctx.arc(0, -115, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawChristmasDecorations(ctx, cameraX) {
  for (let i = 0; i < 18; i++) {
    const worldX = i * 175 + 80;
    const screenX = worldX - cameraX * 0.8;

    if (screenX < -70 || screenX > 970) continue;

    drawPineTree(ctx, screenX, 440, 0.55 + (i % 3) * 0.12);
  }

  const snowmanX = 450 - cameraX * 0.55;

  if (snowmanX > -50 && snowmanX < 950) {
    ctx.save();

    ctx.fillStyle = "#f4fbff";
    ctx.shadowColor = "#b9edff";
    ctx.shadowBlur = 12;

    ctx.beginPath();
    ctx.arc(snowmanX, 414, 23, 0, Math.PI * 2);
    ctx.arc(snowmanX, 377, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#24364b";
    ctx.beginPath();
    ctx.arc(snowmanX - 6, 374, 2, 0, Math.PI * 2);
    ctx.arc(snowmanX + 6, 374, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff9d42";
    ctx.beginPath();
    ctx.moveTo(snowmanX, 380);
    ctx.lineTo(snowmanX + 13, 384);
    ctx.lineTo(snowmanX, 386);
    ctx.fill();

    ctx.fillStyle = "#c73555";
    ctx.fillRect(snowmanX - 16, 390, 32, 5);
    ctx.fillRect(snowmanX - 10, 360, 20, 5);
    ctx.fillRect(snowmanX - 7, 343, 14, 18);

    ctx.restore();
  }

  ctx.fillStyle = "#e8f5ff";
  ctx.fillRect(0, 440, 900, 60);

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 440, 900, 5);
}

export function drawSnow(ctx) {
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.85)";

  snowflakes.forEach(snow => {
    ctx.beginPath();
    ctx.arc(snow.x, snow.y, snow.size, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

export function drawChristmasPlatforms(ctx, cameraX) {
  const allPlatforms = [
    ...christmasPlatforms,
    movingPlatform,
    ...crumblingPlatforms.filter(platform => !platform.broken)
  ];

  allPlatforms.forEach(platform => {
    const x = platform.x - cameraX;
    if (x + platform.width < 0 || x > 900) return;

    const warning = platform.status === "warning";

    ctx.save();

    if (warning) {
      ctx.translate(Math.sin(Date.now() / 35) * 2, 0);
      ctx.fillStyle = "#ff7043";
      ctx.shadowColor = "#ff3d00";
      ctx.shadowBlur = 18;
    } else {
      ctx.fillStyle = "#8ac8e8";
    }

    ctx.fillRect(x, platform.y, platform.width, platform.height);

    ctx.shadowBlur = 0;
    ctx.fillStyle = warning ? "#ffcc80" : "#f4fbff";
    ctx.fillRect(x, platform.y, platform.width, 5);

    if (warning) {
      ctx.strokeStyle = "#ff3d00";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 20, platform.y + 5);
      ctx.lineTo(x + 35, platform.y + 14);
      ctx.lineTo(x + 50, platform.y + 5);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 9px Arial";
      ctx.textAlign = "center";
      ctx.fillText("!", x + platform.width / 2, platform.y - 7);
    } else {
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.fillRect(x + 8, platform.y + 7, platform.width - 16, 3);
    }

    ctx.restore();
  });

  iceSpikes.forEach(spike => {
    const x = spike.x - cameraX;
    if (x < -50 || x > 950) return;

    ctx.fillStyle = "#9be8ff";
    ctx.beginPath();
    ctx.moveTo(x, spike.y + spike.height);
    ctx.lineTo(x + spike.width / 2, spike.y);
    ctx.lineTo(x + spike.width, spike.y + spike.height);
    ctx.closePath();
    ctx.fill();
  });

  snowDrifts.forEach(drift => {
    const x = drift.x - cameraX;
    if (x < -100 || x > 950) return;

    ctx.fillStyle = "#d8efff";
    ctx.beginPath();
    ctx.ellipse(
      x + drift.width / 2, 438,
      drift.width / 2, 9, 0, Math.PI, 0
    );
    ctx.fill();
  });
}

export function drawChristmasGifts(ctx, cameraX) {
  gifts.forEach(gift => {
    if (gift.collected) return;

    const x = gift.x - cameraX;
    if (x < -40 || x > 940) return;

    ctx.save();
    ctx.shadowColor = gift.color;
    ctx.shadowBlur = 20;
    ctx.fillStyle = gift.color;
    ctx.fillRect(x - 13, gift.y - 12, 26, 25);

    ctx.fillStyle = "#fff2c6";
    ctx.fillRect(x - 3, gift.y - 12, 6, 25);
    ctx.fillRect(x - 13, gift.y - 3, 26, 5);

    ctx.strokeStyle = "#fff2c6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x - 5, gift.y - 13, 6, Math.PI, 0);
    ctx.arc(x + 5, gift.y - 13, 6, Math.PI, 0);
    ctx.stroke();

    ctx.restore();
  });
}

export function drawChristmasTree(ctx, cameraX) {
  const x = christmasTree.x - cameraX;
  if (x < -120 || x > 1020) return;

  drawPineTree(ctx, x + 50, 440, 1.35, true);

  ctx.save();
  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 15px Arial";
  ctx.textAlign = "center";
  ctx.shadowColor = "#ffd166";
  ctx.shadowBlur = 15;
  ctx.fillText("CHRISTMAS TREE", x + 50, 265);
  ctx.restore();
}

export function drawSnowstormOverlay(ctx) {
  if (!isSnowstormActive()) return;

  ctx.save();
  ctx.fillStyle = "rgba(205, 230, 255, 0.22)";
  ctx.fillRect(0, 0, 900, 500);

  ctx.fillStyle = "rgba(255,255,255,0.2)";

  for (let i = 0; i < 35; i++) {
    const x = (i * 83 + Date.now() / 8) % 950;
    const y = (i * 47 + Date.now() / 5) % 500;

    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
