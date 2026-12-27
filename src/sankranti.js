// ================================================
// SANKRANTHI WORLD
// Festival Relay: Lights of the World
// ================================================

export const SANKRANTI_WORLD_WIDTH = 4000;
export const SANKRANTI_WORLD_HEIGHT = 500;

// --------------------------------
// MAIN WORLD PLATFORMS
// --------------------------------

export const sankrantiPlatforms = [
  { x: 0, y: 440, width: 4000, height: 60, type: "ground" },

  { x: 260, y: 365, width: 150, height: 20, type: "roof" },
  { x: 520, y: 320, width: 170, height: 20, type: "roof" },
  { x: 820, y: 370, width: 150, height: 20, type: "roof" },
  { x: 1110, y: 315, width: 180, height: 20, type: "roof" },
  { x: 1460, y: 355, width: 170, height: 20, type: "roof" },
  { x: 1780, y: 300, width: 180, height: 20, type: "roof" },
  { x: 2110, y: 355, width: 170, height: 20, type: "roof" },
  { x: 2460, y: 305, width: 180, height: 20, type: "roof" },
  { x: 2810, y: 355, width: 170, height: 20, type: "roof" },
  { x: 3190, y: 300, width: 180, height: 20, type: "roof" },
  { x: 3530, y: 350, width: 180, height: 20, type: "roof" },

  { x: 430, y: 405, width: 90, height: 18, type: "haystack", crumble: true },
  { x: 1010, y: 400, width: 95, height: 18, type: "haystack", crumble: true },
  { x: 1650, y: 405, width: 95, height: 18, type: "haystack", crumble: true },
  { x: 2300, y: 400, width: 100, height: 18, type: "haystack", crumble: true },
  { x: 3000, y: 405, width: 100, height: 18, type: "haystack", crumble: true },

  { x: 700, y: 390, width: 100, height: 16, type: "wood" },
  { x: 1360, y: 395, width: 100, height: 16, type: "wood" },
  { x: 1990, y: 390, width: 100, height: 16, type: "wood" },
  { x: 2660, y: 390, width: 100, height: 16, type: "wood" },
  { x: 3400, y: 390, width: 100, height: 16, type: "wood" }
];

// --------------------------------
// SUGARCANE BRIDGES
// --------------------------------

export const sugarcaneBridges = [
  { x: 700, y: 350, width: 130, height: 15, angle: 0, phase: 0 },
  { x: 1320, y: 345, width: 140, height: 15, angle: 0, phase: 1.5 },
  { x: 1950, y: 340, width: 140, height: 15, angle: 0, phase: 2.5 },
  { x: 2600, y: 345, width: 140, height: 15, angle: 0, phase: 3.5 },
  { x: 3300, y: 340, width: 150, height: 15, angle: 0, phase: 4.5 }
];

// --------------------------------
// MOVING KITE PLATFORMS
// --------------------------------

export const kitePlatforms = [
  { x: 350, y: 285, baseY: 285, width: 90, height: 16, phase: 0, speed: 0.8 },
  { x: 920, y: 260, baseY: 260, width: 100, height: 16, phase: 1.5, speed: 1 },
  { x: 1510, y: 255, baseY: 255, width: 95, height: 16, phase: 2.5, speed: 1.1 },
  { x: 2200, y: 260, baseY: 260, width: 100, height: 16, phase: 3.5, speed: 1.2 },
  { x: 2870, y: 250, baseY: 250, width: 100, height: 16, phase: 4.5, speed: 1.3 },
  { x: 3550, y: 255, baseY: 255, width: 110, height: 16, phase: 5.5, speed: 1.4 }
];

// --------------------------------
// COLLECTIBLE KITES
// --------------------------------

export const sankrantiKites = [];

const kiteColours = [
  "#ff4d6d", "#ffd166", "#06d6a0",
  "#4cc9f0", "#c77dff", "#ff8c42"
];

function createKites() {
  sankrantiKites.length = 0;

  for (let i = 0; i < 15; i++) {
    const rare = i === 4 || i === 9 || i === 13;

    sankrantiKites.push({
      x: 180 + i * 245,
      y: 170 + (i % 4) * 48,
      baseY: 170 + (i % 4) * 48,
      size: 13 + (i % 3) * 3,
      colour: kiteColours[i % kiteColours.length],
      phase: i * 0.8,
      collected: false,
      rare,
      energy: rare ? 10 : 6
    });
  }
}

// --------------------------------
// CHECKPOINTS
// --------------------------------

export const sankrantiCheckpoints = [
  { x: 1000, y: 385, active: false },
  { x: 2050, y: 385, active: false },
  { x: 3100, y: 385, active: false }
];

// --------------------------------
// POWER-UPS
// --------------------------------

export const sankrantiPowerUps = [
  { x: 475, y: 370, type: "extraJump", active: false, collected: false, hidden: true },
  { x: 1050, y: 365, type: "speed", active: false, collected: false, hidden: true },
  { x: 1690, y: 370, type: "shield", active: false, collected: false, hidden: true },
  { x: 2345, y: 365, type: "extraJump", active: false, collected: false, hidden: true },
  { x: 3045, y: 370, type: "speed", active: false, collected: false, hidden: true }
];

// --------------------------------
// BIRDS
// --------------------------------

export const sankrantiBirds = [
  { x: 600, y: 115, baseY: 115, phase: 0, speed: 1 },
  { x: 1250, y: 145, baseY: 145, phase: 1, speed: 1.2 },
  { x: 1900, y: 105, baseY: 105, phase: 2, speed: 1.1 },
  { x: 2550, y: 135, baseY: 135, phase: 3, speed: 1.3 },
  { x: 3300, y: 110, baseY: 110, phase: 4, speed: 1.2 }
];

// --------------------------------
// FALLING OBJECTS
// --------------------------------

export const fallingObjects = [
  { x: 850, y: -100, warning: 0, active: false, hit: false },
  { x: 1550, y: -200, warning: 0, active: false, hit: false },
  { x: 2250, y: -150, warning: 0, active: false, hit: false },
  { x: 2900, y: -250, warning: 0, active: false, hit: false },
  { x: 3650, y: -100, warning: 0, active: false, hit: false }
];

// --------------------------------
// VILLAGERS
// --------------------------------

export const sankrantiVillagers = [
  { x: 180, y: 415, activity: "kite", phase: 0 },
  { x: 580, y: 415, activity: "decorate", phase: 1 },
  { x: 900, y: 415, activity: "celebrate", phase: 2 },
  { x: 1400, y: 415, activity: "sugarcane", phase: 3 },
  { x: 1850, y: 415, activity: "kite", phase: 4 },
  { x: 2450, y: 415, activity: "decorate", phase: 5 },
  { x: 2850, y: 415, activity: "celebrate", phase: 6 },
  { x: 3450, y: 415, activity: "sugarcane", phase: 7 }
];

// --------------------------------
// BHOGI BONFIRES
// --------------------------------

export const bhogiBonfires = [
  { x: 750, y: 415, phase: 0 },
  { x: 1750, y: 415, phase: 1 },
  { x: 2750, y: 415, phase: 2 },
  { x: 3650, y: 415, phase: 3 }
];

// --------------------------------
// FINAL SUN
// --------------------------------

export const finalSun = {
  x: 3800,
  y: 250,
  radius: 65,
  activated: false,
  rising: false,
  rise: 0,
  wave: 0
};

// --------------------------------
// GAME STATE
// --------------------------------

export const sankrantiState = {
  kiteCount: 0,
  energy: 0,
  maxEnergy: 100,
  shieldTimer: 0,
  shieldExtension: 0,
  extraJumps: 0,
  speedTimer: 0,
  checkpoint: 0,
  checkpointX: 80,
  checkpointY: 395,
  completed: false,
  sunActivated: false,
  message: "Collect magical kites to restore the village!",
  messageTimer: 300,
  difficulty: 1,
  animationTime: 0,
  energyWave: 0,
  hitCooldown: 0,
  fireworks: false,
  haystackTimers: {},
  hiddenPowerUpsRevealed: false
};

// --------------------------------
// RESET
// --------------------------------

export function resetSankranti() {
  createKites();

  Object.assign(sankrantiState, {
    kiteCount: 0,
    energy: 0,
    shieldTimer: 0,
    shieldExtension: 0,
    extraJumps: 0,
    speedTimer: 0,
    checkpoint: 0,
    checkpointX: 80,
    checkpointY: 395,
    completed: false,
    sunActivated: false,
    message: "Collect magical kites to restore the village!",
    messageTimer: 300,
    difficulty: 1,
    animationTime: 0,
    energyWave: 0,
    hitCooldown: 0,
    fireworks: false,
    haystackTimers: {},
    hiddenPowerUpsRevealed: false
  });

  Object.assign(finalSun, {
    activated: false,
    rising: false,
    rise: 0,
    wave: 0
  });

  sankrantiCheckpoints.forEach(p => p.active = false);

  sankrantiPowerUps.forEach(p => {
    p.active = false;
    p.collected = false;
    p.hidden = true;
  });

  sugarcaneBridges.forEach(b => b.angle = 0);

  kitePlatforms.forEach(p => p.y = p.baseY);

  fallingObjects.forEach((o, i) => {
    o.y = -100 - i * 40;
    o.warning = 0;
    o.active = false;
    o.hit = false;
  });
}

// --------------------------------
// COLLISION PLATFORMS
// --------------------------------

export function getSankrantiCollisionPlatforms() {
  const moving = kitePlatforms.map(p => ({
    x: p.x, y: p.y, width: p.width,
    height: p.height, type: "kite"
  }));

  const bridges = sugarcaneBridges.map(b => ({
    x: b.x, y: b.y, width: b.width,
    height: b.height, type: "bridge"
  }));

  const haystacks = sankrantiPlatforms.filter(p =>
    p.type === "haystack" &&
    (!sankrantiState.haystackTimers[p.x] ||
      sankrantiState.haystackTimers[p.x] > 0)
  );

  return [
    ...sankrantiPlatforms.filter(p => p.type !== "haystack"),
    ...haystacks,
    ...moving,
    ...bridges
  ];
}

// --------------------------------
// UPDATE WORLD ANIMATIONS
// --------------------------------

export function updateSankranti(delta = 1) {
  const step = Math.min(delta, 2);

  sankrantiState.animationTime += step;

  sankrantiState.difficulty = Math.min(
    1.8, 1 + sankrantiState.animationTime / 18000
  );

  if (sankrantiState.messageTimer > 0) sankrantiState.messageTimer -= step;
  if (sankrantiState.hitCooldown > 0) sankrantiState.hitCooldown -= step;
  if (sankrantiState.shieldTimer > 0) sankrantiState.shieldTimer -= step;
  if (sankrantiState.speedTimer > 0) sankrantiState.speedTimer -= step;

  if (sankrantiState.energy >= 100 && sankrantiState.shieldTimer <= 0) {
    sankrantiState.shieldTimer = 600 + sankrantiState.shieldExtension;
    sankrantiState.shieldExtension = 0;
    sankrantiState.message = "Magical shield activated!";
    sankrantiState.messageTimer = 150;
  }

  sugarcaneBridges.forEach(b => {
    b.phase += 0.025 * step;
    b.angle = Math.sin(b.phase) * 0.035;
  });

  kitePlatforms.forEach(p => {
    p.phase += 0.018 * p.speed * sankrantiState.difficulty * step;
    p.y = p.baseY + Math.sin(p.phase) * 24;
  });

  sankrantiKites.forEach(k => {
    if (!k.collected) {
      k.y = k.baseY + Math.sin(
        sankrantiState.animationTime * 0.045 + k.phase
      ) * 9;
    }
  });

  sankrantiBirds.forEach(b => {
    b.phase += 0.035 * b.speed * step;
    b.y = b.baseY + Math.sin(b.phase) * 13;
  });

  Object.keys(sankrantiState.haystackTimers).forEach(key => {
    if (sankrantiState.haystackTimers[key] > 0) {
      sankrantiState.haystackTimers[key] -= step;
    }
  });

  fallingObjects.forEach(o => {
    if (!o.active) {
      o.warning += step;
      if (o.warning >= 100) {
        o.active = true;
        o.y = -30;
      }
    } else {
      o.y += 4 * sankrantiState.difficulty * step;

      if (o.y > 450) {
        o.y = -100;
        o.active = false;
        o.warning = 0;
        o.hit = false;
      }
    }
  });

  if (finalSun.rising) {
    finalSun.rise = Math.min(100, finalSun.rise + step * 0.8);
    finalSun.wave += step * 5;

    if (finalSun.rise >= 100) {
      sankrantiState.completed = true;
      sankrantiState.fireworks = true;
    }
  }

  if (sankrantiState.energyWave > 0) {
    sankrantiState.energyWave += step * 5;
  }
}

// --------------------------------
// KITE COLLECTION
// --------------------------------

export function collectSankrantiKites(player) {
  if (!player) return 0;

  let count = 0;

  sankrantiKites.forEach(k => {
    if (k.collected) return;

    const dx = player.x + player.width / 2 - k.x;
    const dy = player.y + player.height / 2 - k.y;

    if (Math.hypot(dx, dy) < 34) {
      k.collected = true;
      count++;

      sankrantiState.kiteCount++;
      sankrantiState.energy = Math.min(
        100, sankrantiState.energy + k.energy
      );

      sankrantiState.message = k.rare
        ? "Rare golden kite! Bonus energy!"
        : "Kite collected!";

      sankrantiState.messageTimer = 90;
    }
  });

  return count;
}

// --------------------------------
// POWER-UP COLLECTION
// --------------------------------

export function collectSankrantiPowerUps(player) {
  if (!player) return 0;

  let collected = 0;

  sankrantiPlatforms.forEach(platform => {
    if (platform.type !== "haystack") return;

    const near = Math.abs(
      player.x + player.width / 2 -
      (platform.x + platform.width / 2)
    ) < 65;

    if (near) {
      sankrantiPowerUps.forEach(power => {
        if (Math.abs(power.x - platform.x) < 65 && !power.collected) {
          power.hidden = false;
          power.active = true;
        }
      });
    }
  });

  sankrantiPowerUps.forEach(power => {
    if (!power.active || power.collected || power.hidden) return;

    const touching =
      player.x < power.x + 24 &&
      player.x + player.width > power.x - 12 &&
      player.y < power.y + 24 &&
      player.y + player.height > power.y - 12;

    if (!touching) return;

    power.collected = true;
    collected++;

    if (power.type === "extraJump") {
      sankrantiState.extraJumps++;
      sankrantiState.message = "Extra jump unlocked!";
    } else if (power.type === "speed") {
      sankrantiState.speedTimer = 420;
      sankrantiState.message = "Speed boost activated!";
    } else if (power.type === "shield") {
      sankrantiState.shieldExtension += 300;
      sankrantiState.shieldTimer = Math.max(
        sankrantiState.shieldTimer, 300
      );
      sankrantiState.message = "Shield extended!";
    }

    sankrantiState.messageTimer = 120;
  });

  return collected;
}

export function consumeSankrantiExtraJump() {
  if (sankrantiState.extraJumps <= 0) return false;
  sankrantiState.extraJumps--;
  return true;
}

export function getSankrantiPlayerSpeed(baseSpeed) {
  return sankrantiState.speedTimer > 0
    ? baseSpeed * 1.45
    : baseSpeed;
}

// --------------------------------
// CHECKPOINTS
// --------------------------------

export function updateSankrantiCheckpoints(player) {
  if (!player) return null;

  let activated = null;

  sankrantiCheckpoints.forEach((point, index) => {
    if (point.active) return;

    if (player.x + player.width / 2 >= point.x) {
      point.active = true;

      sankrantiState.checkpoint = index + 1;
      sankrantiState.checkpointX = point.x;
      sankrantiState.checkpointY = 395;

      sankrantiState.message = `Checkpoint ${index + 1} reached!`;
      sankrantiState.messageTimer = 150;

      activated = {
        x: sankrantiState.checkpointX,
        y: sankrantiState.checkpointY
      };
    }
  });

  return activated;
}

export function getSankrantiCheckpoint() {
  return {
    x: sankrantiState.checkpointX,
    y: sankrantiState.checkpointY
  };
}

// --------------------------------
// OBSTACLE COLLISIONS
// --------------------------------

export function checkSankrantiCollisions(player) {
  if (!player || sankrantiState.hitCooldown > 0) return false;
  if (sankrantiState.shieldTimer > 0) return false;

  const px = player.x;
  const py = player.y;
  const pw = player.width;
  const ph = player.height;

  let hit = false;

  fallingObjects.forEach(o => {
    if (!o.active || o.hit) return;

    const touching =
      px < o.x + 28 &&
      px + pw > o.x - 12 &&
      py < o.y + 30 &&
      py + ph > o.y;

    if (touching) {
      o.hit = true;
      o.y = -150;
      o.active = false;
      o.warning = 0;
      hit = true;
    }
  });

  sankrantiBirds.forEach(b => {
    const touching =
      px < b.x + 22 &&
      px + pw > b.x - 22 &&
      py < b.y + 18 &&
      py + ph > b.y - 18;

    if (touching) hit = true;
  });

  if (hit) {
    sankrantiState.energy = Math.max(0, sankrantiState.energy - 8);
    sankrantiState.hitCooldown = 75;
    sankrantiState.message = "Careful! Some festival energy was lost.";
    sankrantiState.messageTimer = 130;

    player.x = Math.max(
      sankrantiState.checkpointX,
      player.x - 45
    );

    player.velocityX = 0;
    player.velocityY = -3;

    return true;
  }

  return false;
}

// --------------------------------
// SHIELD AND SUN
// --------------------------------

export function isSankrantiShieldActive() {
  return sankrantiState.shieldTimer > 0;
}


export function activateSankrantiSun(player) {
  if (!player || sankrantiState.kiteCount < 15) return false;
  if (finalSun.activated) return false;

  // Sun daggariki reach ayinappudu activate avuthundi.
  // Ground level lo unna kuda work avuthundi.
  const reachedSun =
    player.x + player.width >= finalSun.x - 115;

  if (!reachedSun) return false;

  // All 15 kites collected: restore full festival energy.
  sankrantiState.energy = 100;

  finalSun.activated = true;
  finalSun.rising = true;

  sankrantiState.sunActivated = true;
  sankrantiState.energyWave = 1;
  sankrantiState.message =
    "The Sun is restored! Sankranthi village is glowing!";
  sankrantiState.messageTimer = 300;

  return true;
}


export function isSankrantiComplete() {
  return sankrantiState.completed;
}

export function getSankrantiKiteCount() {
  return sankrantiState.kiteCount;
}

export function getSankrantiEnergy() {
  return sankrantiState.energy;
}

export function getSankrantiProgress() {
  return {
    kiteCount: sankrantiState.kiteCount,
    energy: sankrantiState.energy,
    checkpoint: sankrantiState.checkpoint,
    shield: isSankrantiShieldActive(),
    distanceToSun: Math.max(
      0, finalSun.x - sankrantiState.checkpointX
    )
  };
}

// --------------------------------
// BACKGROUND
// --------------------------------

export function drawSankrantiBackground(ctx, cameraX) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 500);
  gradient.addColorStop(0, "#55c8ff");
  gradient.addColorStop(0.55, "#b5eaff");
  gradient.addColorStop(1, "#ffe6a1");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1000, 500);

  ctx.save();
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = "#fff1a8";
  ctx.beginPath();
  ctx.arc(820, 90, 48, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = "#fff4bd";
  ctx.lineWidth = 18;

  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    ctx.beginPath();
    ctx.moveTo(
      820 + Math.cos(angle) * 55,
      90 + Math.sin(angle) * 55
    );
    ctx.lineTo(
      820 + Math.cos(angle) * 140,
      90 + Math.sin(angle) * 140
    );
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 8; i++) {
    const x = ((i * 190 - cameraX * 0.12) % 1200 + 1200) % 1200 - 80;
    const y = 55 + (i % 3) * 35;

    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.arc(x + 25, y - 10, 28, 0, Math.PI * 2);
    ctx.arc(x + 55, y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();

  for (let i = 0; i < 35; i++) {
    const x = ((i * 137 - cameraX * 0.2) % 1050 + 1050) % 1050;
    const y = 35 + (i * 47) % 220;

    ctx.globalAlpha = 0.25 + Math.sin(
      sankrantiState.animationTime * 0.04 + i
    ) * 0.2;

    ctx.fillStyle = "#fff8bd";
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  drawDistantScenery(ctx, cameraX);
}

// --------------------------------
// DISTANT SCENERY
// --------------------------------

function drawDistantScenery(ctx, cameraX) {
  ctx.fillStyle = "#76bd75";
  ctx.beginPath();
  ctx.moveTo(0, 300);

  for (let x = 0; x <= 1100; x += 100) {
    ctx.lineTo(x, 220 + Math.sin(x * 0.01) * 35);
  }

  ctx.lineTo(1100, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#92c968";
  ctx.fillRect(0, 320, 1000, 120);

  ctx.strokeStyle = "rgba(255,239,154,0.35)";
  ctx.lineWidth = 3;

  for (let i = 0; i < 14; i++) {
    const y = 330 + i * 8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1000, y);
    ctx.stroke();
  }

  for (let i = 0; i < 12; i++) {
    const x = ((i * 155 - cameraX * 0.3) % 1200 + 1200) % 1200 - 50;
    const y = 310 + (i % 3) * 8;

    ctx.strokeStyle = "#81512f";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 4, y - 70);
    ctx.stroke();

    ctx.fillStyle = "#27834a";

    for (let leaf = 0; leaf < 6; leaf++) {
      const angle = leaf * Math.PI / 3;

      ctx.beginPath();
      ctx.ellipse(
        x + 4 + Math.cos(angle) * 25,
        y - 73 + Math.sin(angle) * 13,
        25, 7, angle, 0, Math.PI * 2
      );
      ctx.fill();
    }
  }

  const templeX = 650 - cameraX * 0.35;

  ctx.fillStyle = "#d77a3b";
  ctx.fillRect(templeX, 240, 65, 95);

  ctx.fillStyle = "#f4b85a";
  ctx.beginPath();
  ctx.moveTo(templeX - 10, 240);
  ctx.lineTo(templeX + 32, 165);
  ctx.lineTo(templeX + 75, 240);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#fff0bd";
  ctx.fillRect(templeX + 27, 280, 12, 55);
}

// --------------------------------
// VILLAGE DECORATIONS
// Background kites intentionally removed.
// --------------------------------

export function drawSankrantiDecorations(ctx, cameraX) {
  for (let i = 0; i < 18; i++) {
    const worldX = i * 245 + 80;
    const x = worldX - cameraX * 0.72;

    if (x < -180 || x > 1100) continue;

    const width = 120 + (i % 3) * 18;
    const height = 65 + (i % 2) * 18;
    const y = 440 - height;

    const colours = [
      "#f2b36b", "#f28b82", "#f4d06f",
      "#8ed1b2", "#9fc5e8", "#e6a6cf"
    ];

    ctx.fillStyle = colours[i % colours.length];
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = i % 2 === 0 ? "#a84d35" : "#8d4b36";
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 4);
    ctx.lineTo(x + width / 2, y - 35);
    ctx.lineTo(x + width + 12, y + 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#68402c";
    ctx.fillRect(x + width / 2 - 12, y + height - 38, 24, 38);

    ctx.fillStyle = "#d8f4ff";
    ctx.fillRect(x + 15, y + 20, 20, 20);
    ctx.fillRect(x + width - 35, y + 20, 20, 20);

    ctx.strokeStyle = "#287c48";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x + 15, y + 10);
    ctx.quadraticCurveTo(
      x + width / 2, y + 28,
      x + width - 15, y + 10
    );
    ctx.stroke();

    for (let flower = 0; flower < 7; flower++) {
      ctx.fillStyle = flower % 2 ? "#ffcf48" : "#f26b4f";
      ctx.beginPath();
      ctx.arc(x + 20 + flower * 14, y + 15, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    drawMuggu(ctx, x + width / 2, 433, 15);
  }

  for (let i = 0; i < 25; i++) {
    const x = ((i * 95 - cameraX * 0.9) % 1100 + 1100) % 1100;

    ctx.strokeStyle = "#338c42";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, 438);
    ctx.lineTo(x - 3, 405);
    ctx.stroke();

    ctx.fillStyle = "#5ebc58";
    ctx.beginPath();
    ctx.ellipse(x - 10, 416, 13, 4, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(x + 9, 423, 13, 4, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawMuggu(ctx, x, y, size) {
  ctx.save();
  ctx.strokeStyle = "#fff8e8";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();

  ctx.fillStyle = "#ff6b6b";
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// --------------------------------
// PLATFORM DRAWING
// --------------------------------

export function drawSankrantiPlatforms(ctx, cameraX) {
  sankrantiPlatforms.forEach(platform => {
    const x = platform.x - cameraX;

    if (x + platform.width < -20 || x > 1020) return;

    if (platform.type === "ground") {
      ctx.fillStyle = "#8c5b35";
      ctx.fillRect(x, platform.y, platform.width, platform.height);

      ctx.fillStyle = "#69ae45";
      ctx.fillRect(x, platform.y, platform.width, 10);

      ctx.fillStyle = "#4e9b3c";
      for (let i = 0; i < platform.width; i += 30) {
        ctx.fillRect(x + i, platform.y + 9, 18, 4);
      }
    } else if (platform.type === "roof") {
      ctx.fillStyle = "#a74d36";
      ctx.fillRect(x, platform.y, platform.width, platform.height);

      ctx.fillStyle = "#d9794b";
      ctx.fillRect(x, platform.y, platform.width, 5);
    } else if (platform.type === "haystack") {
      const remaining = sankrantiState.haystackTimers[platform.x];
      if (remaining !== undefined && remaining <= 0) return;

      ctx.fillStyle = "#e5ad43";
      ctx.beginPath();
      ctx.ellipse(
        x + platform.width / 2,
        platform.y + 5,
        platform.width / 2,
        18,
        0, Math.PI, Math.PI * 2
      );
      ctx.fill();

      ctx.strokeStyle = "#bd812c";
      ctx.lineWidth = 2;

      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 12 + i * 15, platform.y + 4);
        ctx.lineTo(x + 20 + i * 15, platform.y - 8);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = "#a56d43";
      ctx.fillRect(x, platform.y, platform.width, platform.height);

      ctx.fillStyle = "#e5b96d";
      ctx.fillRect(x, platform.y, platform.width, 4);
    }
  });

  kitePlatforms.forEach(platform => {
    const x = platform.x - cameraX;

    if (x + platform.width < -20 || x > 1020) return;

    ctx.save();
    ctx.shadowColor = "#ffe66d";
    ctx.shadowBlur = 14;

    ctx.fillStyle = "#f4c95d";
    ctx.beginPath();
    ctx.roundRect(
      x, platform.y,
      platform.width, platform.height, 8
    );
    ctx.fill();

    ctx.restore();

    ctx.strokeStyle = "#fff7c2";
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 5, platform.y + 3, platform.width - 10, 3);
  });

  drawSugarcaneBridges(ctx, cameraX);
}

function drawSugarcaneBridges(ctx, cameraX) {
  sugarcaneBridges.forEach(bridge => {
    const x = bridge.x - cameraX;

    if (x + bridge.width < -20 || x > 1020) return;

    ctx.save();
    ctx.translate(
      x + bridge.width / 2,
      bridge.y + bridge.height / 2
    );
    ctx.rotate(bridge.angle);

    ctx.fillStyle = "#9acb54";
    ctx.fillRect(-bridge.width / 2, -5, bridge.width, 10);

    ctx.strokeStyle = "#4c913e";
    ctx.lineWidth = 3;

    for (let i = -bridge.width / 2; i < bridge.width / 2; i += 18) {
      ctx.beginPath();
      ctx.moveTo(i, -5);
      ctx.lineTo(i, 5);
      ctx.stroke();
    }

    ctx.restore();
  });
}

// --------------------------------
// COLLECTIBLE KITE DRAWING
// --------------------------------

export function drawSankrantiKites(ctx, cameraX) {
  sankrantiKites.forEach(kite => {
    if (kite.collected) return;

    const x = kite.x - cameraX;
    if (x < -40 || x > 1040) return;

    ctx.save();
    ctx.translate(x, kite.y);
    ctx.rotate(Math.sin(
      kite.phase + sankrantiState.animationTime * 0.04
    ) * 0.15);

    ctx.shadowColor = kite.colour;
    ctx.shadowBlur = kite.rare ? 24 : 12;

    ctx.fillStyle = kite.rare ? "#fff0a6" : kite.colour;
    ctx.beginPath();
    ctx.moveTo(0, -kite.size);
    ctx.lineTo(kite.size, 0);
    ctx.lineTo(0, kite.size);
    ctx.lineTo(-kite.size, 0);
    ctx.closePath();
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.strokeStyle = "#fff8d6";
    ctx.beginPath();
    ctx.moveTo(0, kite.size);
    ctx.lineTo(0, kite.size + 15);
    ctx.stroke();

    ctx.restore();
  });
}

// --------------------------------
// BIRDS
// --------------------------------

export function drawSankrantiBirds(ctx, cameraX) {
  sankrantiBirds.forEach(bird => {
    const x = bird.x - cameraX;
    if (x < -40 || x > 1040) return;

    const wing = Math.sin(bird.phase * 5) * 7;

    ctx.strokeStyle = "#34495e";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(x - 10, bird.y);
    ctx.quadraticCurveTo(x - 3, bird.y - wing, x, bird.y);
    ctx.quadraticCurveTo(x + 5, bird.y - wing, x + 12, bird.y);
    ctx.stroke();
  });
}

// --------------------------------
// FALLING OBJECTS
// --------------------------------

export function drawSankrantiFallingObjects(ctx, cameraX) {
  fallingObjects.forEach(object => {
    const x = object.x - cameraX;
    if (x < -40 || x > 1040) return;

    if (!object.active) {
      if (object.warning > 20) {
        ctx.save();
        ctx.globalAlpha = 0.4 + Math.sin(
          sankrantiState.animationTime * 0.15
        ) * 0.25;

        ctx.fillStyle = "#ff5757";
        ctx.beginPath();
        ctx.ellipse(x, 430, 22, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else {
      ctx.fillStyle = "#7d4b35";
      ctx.beginPath();
      ctx.arc(x, object.y, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#e8a34b";
      ctx.beginPath();
      ctx.arc(x - 3, object.y - 4, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

// --------------------------------
// POWER-UPS
// --------------------------------

export function drawSankrantiPowerUps(ctx, cameraX) {
  sankrantiPowerUps.forEach(power => {
    if (!power.active || power.hidden || power.collected) return;

    const x = power.x - cameraX;
    if (x < -40 || x > 1040) return;

    const colour =
      power.type === "extraJump" ? "#61d8ff" :
      power.type === "speed" ? "#ffbd4a" :
      "#b68cff";

    ctx.save();
    ctx.shadowColor = colour;
    ctx.shadowBlur = 18;

    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x, power.y, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
      power.type === "extraJump" ? "J" :
      power.type === "speed" ? "S" : "✦",
      x, power.y + 5
    );

    ctx.restore();
  });
}

// --------------------------------
// CHECKPOINT DRAWING
// --------------------------------

export function drawSankrantiCheckpoints(ctx, cameraX) {
  sankrantiCheckpoints.forEach((point, index) => {
    const x = point.x - cameraX;
    if (x < -30 || x > 1030) return;

    ctx.fillStyle = "#8d633c";
    ctx.fillRect(x, 365, 5, 75);

    ctx.fillStyle = point.active ? "#ffe66d" : "#e8a84c";
    ctx.beginPath();
    ctx.moveTo(x + 5, 367);
    ctx.lineTo(x + 42, 378);
    ctx.lineTo(x + 5, 390);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.font = "11px Arial";
    ctx.fillText(`CP ${index + 1}`, x - 5, 355);
  });
}

// --------------------------------
// VILLAGERS
// --------------------------------

export function drawSankrantiVillagers(ctx, cameraX) {
  sankrantiVillagers.forEach(person => {
    const x = person.x - cameraX;
    if (x < -30 || x > 1030) return;

    const bounce = Math.sin(
      sankrantiState.animationTime * 0.08 + person.phase
    ) * 2;

    const y = person.y + bounce;

    ctx.fillStyle = person.phase % 2 === 0 ? "#e65f4f" : "#3d8dc5";
    ctx.fillRect(x - 7, y - 25, 14, 22);

    ctx.fillStyle = "#b87548";
    ctx.beginPath();
    ctx.arc(x, y - 32, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#38271d";
    ctx.beginPath();
    ctx.arc(x, y - 37, 7, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#59402e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 3, y - 3);
    ctx.lineTo(x - 5, y + 5);
    ctx.moveTo(x + 3, y - 3);
    ctx.lineTo(x + 5, y + 5);
    ctx.stroke();

    if (person.activity === "kite") {
      ctx.strokeStyle = "#7651a8";
      ctx.beginPath();
      ctx.moveTo(x + 7, y - 17);
      ctx.lineTo(x + 17, y - 45);
      ctx.stroke();

      ctx.fillStyle = "#ffcf55";
      ctx.beginPath();
      ctx.moveTo(x + 17, y - 53);
      ctx.lineTo(x + 24, y - 45);
      ctx.lineTo(x + 17, y - 37);
      ctx.lineTo(x + 10, y - 45);
      ctx.closePath();
      ctx.fill();
    } else if (person.activity === "sugarcane") {
      ctx.strokeStyle = "#4f9b43";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 10, y - 4);
      ctx.lineTo(x + 16, y - 48);
      ctx.stroke();
    } else if (person.activity === "decorate") {
      ctx.fillStyle = "#ffbd4a";
      ctx.beginPath();
      ctx.arc(x + 12, y - 20, 5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#f4bd55";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 20);
      ctx.lineTo(x - 17, y - 30);
      ctx.moveTo(x + 10, y - 20);
      ctx.lineTo(x + 17, y - 30);
      ctx.stroke();
    }
  });
}

// --------------------------------
// BHOGI BONFIRES
// --------------------------------

export function drawBhogiBonfires(ctx, cameraX) {
  bhogiBonfires.forEach(fire => {
    const x = fire.x - cameraX;
    if (x < -50 || x > 1050) return;

    const flicker = Math.sin(
      sankrantiState.animationTime * 0.15 + fire.phase
    ) * 5;

    ctx.strokeStyle = "#75432b";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x - 18, 435);
    ctx.lineTo(x + 18, 435);
    ctx.moveTo(x - 12, 428);
    ctx.lineTo(x + 12, 440);
    ctx.stroke();

    ctx.fillStyle = "#ff8c32";
    ctx.beginPath();
    ctx.moveTo(x - 16, 430);
    ctx.quadraticCurveTo(x - 25, 405 - flicker, x, 390 - flicker);
    ctx.quadraticCurveTo(x + 25, 405 - flicker, x + 16, 430);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffe66d";
    ctx.beginPath();
    ctx.moveTo(x - 7, 429);
    ctx.quadraticCurveTo(x - 8, 409 - flicker, x, 403 - flicker);
    ctx.quadraticCurveTo(x + 12, 414 - flicker, x + 7, 429);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = "#ff9c35";
    ctx.beginPath();
    ctx.arc(x, 415, 45 + flicker, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
}

// --------------------------------
// FINAL SUN
// --------------------------------

export function drawSankrantiSun(ctx, cameraX) {
  const x = finalSun.x - cameraX;
  if (x < -120 || x > 1120) return;

  const y = finalSun.y - finalSun.rise * 0.8;
  const pulse = Math.sin(
    sankrantiState.animationTime * 0.04
  ) * 5;

  ctx.save();
  ctx.translate(x, y);

  ctx.shadowColor = "#ffd84d";
  ctx.shadowBlur = 35;

  ctx.strokeStyle = "#ffca45";
  ctx.lineWidth = 8;

  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6 +
      sankrantiState.animationTime * 0.006;

    ctx.beginPath();
    ctx.moveTo(
      Math.cos(angle) * (finalSun.radius + 8),
      Math.sin(angle) * (finalSun.radius + 8)
    );
    ctx.lineTo(
      Math.cos(angle) * (finalSun.radius + 27 + pulse),
      Math.sin(angle) * (finalSun.radius + 27 + pulse)
    );
    ctx.stroke();
  }

  ctx.fillStyle = "#ffdc58";
  ctx.beginPath();
  ctx.arc(0, 0, finalSun.radius + pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fff2a6";
  ctx.beginPath();
  ctx.arc(-15, -18, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// --------------------------------
// PLAYER SHIELD
// --------------------------------

export function drawSankrantiShield(ctx, player, cameraX) {
  if (!player || !isSankrantiShieldActive()) return;

  const x = player.x - cameraX + player.width / 2;
  const y = player.y + player.height / 2;

  ctx.save();
  ctx.strokeStyle = "#79e5ff";
  ctx.lineWidth = 4;
  ctx.shadowColor = "#53dfff";
  ctx.shadowBlur = 20;

  ctx.beginPath();
  ctx.ellipse(
    x, y,
    player.width * 0.95,
    player.height * 0.9,
    0, 0, Math.PI * 2
  );
  ctx.stroke();

  ctx.restore();
}

// --------------------------------
// ENERGY WAVE
// --------------------------------

export function drawSankrantiEnergyWave(ctx, cameraX) {
  if (sankrantiState.energyWave <= 0) return;

  const x = finalSun.x - cameraX;
  const radius = sankrantiState.energyWave;

  ctx.save();
  ctx.globalAlpha = Math.max(0, 0.6 - radius / 900);
  ctx.strokeStyle = "#ffe66d";
  ctx.lineWidth = 12;

  ctx.beginPath();
  ctx.arc(x, finalSun.y, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

// --------------------------------
// HUD
// --------------------------------

export function drawSankrantiHUD(ctx) {
  ctx.save();

  ctx.fillStyle = "rgba(22, 42, 50, 0.78)";
  ctx.beginPath();
  ctx.roundRect(15, 15, 300, 88, 12);
  ctx.fill();

  ctx.fillStyle = "#fff";
  ctx.font = "bold 15px Arial";
  ctx.textAlign = "left";
  ctx.fillText("FESTIVAL ENERGY", 28, 38);

  ctx.fillStyle = "#354b52";
  ctx.fillRect(28, 48, 260, 15);

  const energyWidth = 260 * (
    sankrantiState.energy / sankrantiState.maxEnergy
  );

  const energyGradient = ctx.createLinearGradient(28, 0, 288, 0);
  energyGradient.addColorStop(0, "#ffb347");
  energyGradient.addColorStop(1, "#ffe66d");

  ctx.fillStyle = energyGradient;
  ctx.fillRect(28, 48, energyWidth, 15);

  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 1;
  ctx.strokeRect(28, 48, 260, 15);

  ctx.fillStyle = "#fff";
  ctx.font = "12px Arial";
  ctx.fillText(`Kites: ${sankrantiState.kiteCount}/15`, 28, 84);
  ctx.fillText(`Checkpoint: ${sankrantiState.checkpoint}/3`, 145, 84);

  ctx.fillText(
    isSankrantiShieldActive() ? "Shield: ON" : "Shield: OFF",
    28, 98
  );

  ctx.restore();
}

// --------------------------------
// MESSAGE
// --------------------------------

export function drawSankrantiMessage(ctx) {
  if (sankrantiState.messageTimer <= 0) return;

  ctx.save();

  ctx.font = "bold 18px Arial";
  ctx.textAlign = "center";

  const width = Math.min(
    650,
    ctx.measureText(sankrantiState.message).width + 45
  );

  ctx.fillStyle = "rgba(25, 39, 48, 0.82)";
  ctx.beginPath();
  ctx.roundRect(500 - width / 2, 115, width, 42, 10);
  ctx.fill();

  ctx.fillStyle = "#fff4bd";
  ctx.fillText(sankrantiState.message, 500, 142);

  ctx.restore();
}

// --------------------------------
// COMPLETE STAGE DRAW
// --------------------------------

export function drawSankrantiStage(ctx, cameraX, player) {
  drawSankrantiBackground(ctx, cameraX);
  drawSankrantiDecorations(ctx, cameraX);
  drawSankrantiPlatforms(ctx, cameraX);
  drawSankrantiKites(ctx, cameraX);
  drawSankrantiBirds(ctx, cameraX);
  drawSankrantiFallingObjects(ctx, cameraX);
  drawSankrantiPowerUps(ctx, cameraX);
  drawSankrantiCheckpoints(ctx, cameraX);
  drawSankrantiVillagers(ctx, cameraX);
  drawBhogiBonfires(ctx, cameraX);
  drawSankrantiSun(ctx, cameraX);
  drawSankrantiEnergyWave(ctx, cameraX);
  drawSankrantiShield(ctx, player, cameraX);
  drawSankrantiHUD(ctx);
  drawSankrantiMessage(ctx);
}

// Initialize module.
resetSankranti();