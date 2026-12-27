
export const diwaliPlatforms = [
  { x: 0, y: 440, width: 3000, height: 60 },

  { x: 350, y: 365, width: 150, height: 18 },
  { x: 650, y: 315, width: 160, height: 18 },
  { x: 1000, y: 365, width: 170, height: 18 },
  { x: 1300, y: 310, width: 160, height: 18 },
  { x: 1650, y: 365, width: 170, height: 18 },
  { x: 2000, y: 315, width: 160, height: 18 },
  { x: 2350, y: 365, width: 170, height: 18 },
  { x: 2600, y: 310, width: 150, height: 18 }
];

export const diwaliLantern = {
  x: 2780,
  y: 380,
  width: 38,
  activated: false
};

// Ghost guards
const guards = [
  {
    startX: 650, x: 650, y: 390,
    minX: 570, maxX: 850,
    speed: 1.1, direction: 1, stunned: 0
  },
  {
    startX: 1450, x: 1450, y: 390,
    minX: 1350, maxX: 1650,
    speed: 1.3, direction: -1, stunned: 0
  },
  {
    startX: 2200, x: 2200, y: 390,
    minX: 2100, maxX: 2400,
    speed: 1.2, direction: 1, stunned: 0
  }
];

export function resetDiwaliGuards() {
  for (const guard of guards) {
    guard.x = guard.startX;
    guard.direction = 1;
    guard.stunned = 0;
  }

  diwaliLantern.activated = false;
}

export function updateDiwaliGuards(
  player,
  dimmed,
  onCaught,
  invulnerable
) {
  for (const guard of guards) {
    if (guard.stunned > 0) {
      guard.stunned--;
      continue;
    }

    // Ghost patrol
    guard.x += guard.speed * guard.direction;

    if (guard.x >= guard.maxX) {
      guard.x = guard.maxX;
      guard.direction = -1;
    }

    if (guard.x <= guard.minX) {
      guard.x = guard.minX;
      guard.direction = 1;
    }

    // Ghost-player collision
    if (!invulnerable && !dimmed) {
      const playerCenterX = player.x + player.width / 2;
      const playerCenterY = player.y + player.height / 2;

      const horizontalDistance = Math.abs(
        playerCenterX - guard.x
      );

      const verticalDistance = Math.abs(
        playerCenterY - guard.y
      );

      if (
        horizontalDistance < 27 &&
        verticalDistance < 35
      ) {
        onCaught();
        return;
      }
    }
  }
}

export function stunDiwaliGuards() {
  for (const guard of guards) {
    guard.stunned = 180;
  }
}

export function drawDiwaliGuards(ctx, cameraX) {
  for (const guard of guards) {
    const screenX = guard.x - cameraX;

    if (screenX < -50 || screenX > 950) continue;

    ctx.save();

    ctx.fillStyle =
      guard.stunned > 0 ? "#9fffe0" : "#d8b4ff";

    ctx.shadowColor =
      guard.stunned > 0 ? "#80edcc" : "#c77dff";

    ctx.shadowBlur = 15;

    ctx.beginPath();
    ctx.arc(screenX, guard.y, 19, Math.PI, 0);
    ctx.lineTo(screenX + 19, guard.y + 20);
    ctx.lineTo(screenX + 10, guard.y + 14);
    ctx.lineTo(screenX, guard.y + 20);
    ctx.lineTo(screenX - 10, guard.y + 14);
    ctx.lineTo(screenX - 19, guard.y + 20);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#25213d";

    ctx.beginPath();
    ctx.arc(screenX - 7, guard.y - 2, 3, 0, Math.PI * 2);
    ctx.arc(screenX + 7, guard.y - 2, 3, 0, Math.PI * 2);
    ctx.fill();

    if (guard.stunned <= 0) {
      ctx.strokeStyle = "rgba(255, 100, 120, 0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(screenX, guard.y, 34, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }
}

export function drawDiwaliBackground(ctx, cameraX) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 500);
  gradient.addColorStop(0, "#101638");
  gradient.addColorStop(1, "#442052");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 900, 500);

  // Stars
  for (let i = 0; i < 90; i++) {
    const worldX = (i * 137) % 3000;
    const screenX = worldX - cameraX;

    if (screenX < 0 || screenX > 900) continue;

    const starY = 25 + (i * 47) % 230;

    ctx.fillStyle = i % 3 === 0 ? "#ffe9a8" : "#ffffff";

    ctx.beginPath();
    ctx.arc(screenX, starY, i % 4 === 0 ? 2 : 1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Moon
  ctx.fillStyle = "#fff0b5";
  ctx.beginPath();
  ctx.arc(760, 85, 34, 0, Math.PI * 2);
  ctx.fill();

  // Distant buildings
  for (let i = 0; i < 15; i++) {
    const worldX = i * 230;
    const screenX = worldX - cameraX * 0.45;

    if (screenX < -180 || screenX > 1000) continue;

    const buildingHeight = 100 + (i % 4) * 25;

    ctx.fillStyle = i % 2 === 0 ? "#28244e" : "#35244e";
    ctx.fillRect(
      screenX,
      440 - buildingHeight,
      145,
      buildingHeight
    );

    ctx.fillStyle = "#ffcf70";

    for (let wx = 15; wx < 130; wx += 35) {
      for (let wy = 18; wy < buildingHeight - 15; wy += 35) {
        ctx.fillRect(
          screenX + wx,
          440 - buildingHeight + wy,
          10,
          14
        );
      }
    }
  }

  ctx.fillStyle = "#302044";
  ctx.fillRect(0, 440, 900, 60);
}

export function drawDiwaliDecorations(ctx, cameraX) {
  // Rangoli
  for (let i = 0; i < 10; i++) {
    const worldX = 180 + i * 300;
    const screenX = worldX - cameraX;

    if (screenX < -60 || screenX > 960) continue;

    ctx.save();
    ctx.translate(screenX, 432);

    ctx.strokeStyle = "#ffbd5c";
    ctx.lineWidth = 2;

    for (let j = 0; j < 4; j++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.ellipse(0, 0, 22, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Diyas
  for (let i = 0; i < 15; i++) {
    const worldX = 100 + i * 205;
    const screenX = worldX - cameraX;

    if (screenX < -30 || screenX > 930) continue;

    ctx.fillStyle = "#ff9d42";
    ctx.beginPath();
    ctx.ellipse(screenX, 425, 12, 6, 0, 0, Math.PI);
    ctx.fill();

    ctx.fillStyle = "#ffe77a";
    ctx.beginPath();
    ctx.ellipse(screenX, 415, 4, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawDiwaliLantern(ctx, cameraX) {
  const screenX = diwaliLantern.x - cameraX;

  if (screenX < -60 || screenX > 960) return;

  ctx.save();

  ctx.shadowBlur = 25;
  ctx.shadowColor = diwaliLantern.activated
    ? "#6dffb0"
    : "#ffb347";

  ctx.fillStyle = diwaliLantern.activated
    ? "#7dffb0"
    : "#ffbd59";

  ctx.fillRect(
    screenX,
    diwaliLantern.y,
    diwaliLantern.width,
    48
  );

  ctx.restore();

  ctx.strokeStyle = "#fff0bb";
  ctx.lineWidth = 3;

  ctx.strokeRect(
    screenX,
    diwaliLantern.y,
    diwaliLantern.width,
    48
  );

  ctx.fillStyle = "#ffe5a0";
  ctx.fillRect(screenX + 8, diwaliLantern.y - 8, 22, 8);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 14px Arial";
  ctx.textAlign = "center";

  ctx.fillText(
    diwaliLantern.activated ? "LIGHT RESTORED!" : "PRESS E",
    screenX + 19,
    diwaliLantern.y + 83
  );
}
