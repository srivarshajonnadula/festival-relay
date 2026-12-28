
import { player, movePlayer, resetPlayer } from "./player.js";

import {
  diwaliPlatforms, diwaliLantern, drawDiwaliBackground,
  drawDiwaliDecorations, drawDiwaliLantern, drawDiwaliGuards,
  updateDiwaliGuards, stunDiwaliGuards, resetDiwaliGuards
} from "./diwali.js";

import {
  CHRISTMAS_WORLD_WIDTH, drawChristmasBackground,
  drawChristmasDecorations, drawChristmasPlatforms,
  drawChristmasGifts, drawChristmasTree, drawSnow,
  drawSnowstormOverlay, updateChristmas, collectChristmasGifts,
  getGiftCount, isChristmasComplete, resetChristmas,
  getChristmasCollisionPlatforms, updateCrumblingPlatforms,
  isSnowstormActive
} from "./christmas.js";

import {
  NEW_YEAR_WORLD_WIDTH, resetNewYear, getNewYearCollisionPlatforms,
  collectNewYearLanterns, getNewYearLanternCount,
  getNewYearJumpBoosts, consumeNewYearJumpBoost, updateNewYear,
  checkNewYearObstacleCollision, updateNewYearCrystal,
  isMidnightReached, isNewYearComplete, drawNewYearBackground,
  drawNewYearClockTower, drawNewYearLanterns, drawNewYearPlatforms,
  drawNewYearObstacles, drawNewYearCrystal, drawNewYearPortal,
  drawNewYearConfetti
} from "./new-year.js";

import {
  SANKRANTI_WORLD_WIDTH, resetSankranti,
  getSankrantiCollisionPlatforms, updateSankranti,
  collectSankrantiKites, collectSankrantiPowerUps,
  consumeSankrantiExtraJump, getSankrantiPlayerSpeed,
  updateSankrantiCheckpoints, checkSankrantiCollisions,
  activateSankrantiSun, isSankrantiComplete,
  getSankrantiKiteCount, getSankrantiEnergy,
  sankrantiState, sankrantiPlatforms, drawSankrantiStage
} from "./sankranti.js";

// ==========================================
// HTML ELEMENTS
// ==========================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const startButton = document.getElementById("startButton");
const introScreen = document.getElementById("intro-screen");
const gameScreen = document.getElementById("game-screen");

const pauseButton = document.getElementById("pauseButton");
const soundButton = document.getElementById("soundButton");
const motionButton = document.getElementById("motionButton");

const timerDisplay = document.getElementById("timer");
const bestTimeDisplay = document.getElementById("bestTime");
const tensionDisplay = document.getElementById("tensionMeter");
const cooldownDisplay = document.getElementById("cooldown");
const stageTitleDisplay = document.getElementById("stageTitle");
const progressDisplay = document.getElementById("progress");
const ruleChipDisplay = document.getElementById("ruleChip");

// ==========================================
// GAME SETTINGS
// ==========================================

let isPaused = false;
let soundEnabled = true;
let motionEnabled = true;

let gameStartTime = 0;
let pausedAt = 0;
let totalPausedTime = 0;
let finalElapsedTime = 0;
let runFinished = false;

const keys = {};

const WORLD_WIDTH = 3000;

let gameStarted = false;
let gameStage = "diwali";
let cameraX = 0;

let checkpointX = 80;
let checkpointActivated = false;

let caughtUntil = 0;
let caughtMessageUntil = 0;

let rhythmActive = false;
let rhythmBeat = 0;
let nextBeatTime = 0;
let beatReady = false;
let beatCueUntil = 0;

let message = "";
let messageUntil = 0;

let revealStart = 0;
let burstStart = 0;

let audioContext = null;
let lastFrameTime = 0;

let brakeUntil = 0;
let brakeCooldownUntil = 0;

const BRAKE_DURATION = 350;
const BRAKE_COOLDOWN = 2200;

let stageTransitionAt = 0;

let christmasComplete = false;
let newYearComplete = false;
let sankrantiComplete = false;

let treeWarningActive = false;
let sankrantiBaseSpeed = 4;

// ==========================================
// AUDIO
// ==========================================

function startAudio() {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
}

function playSound(frequency, duration, type = "sine", volume = 0.08) {
  if (!soundEnabled || !audioContext || audioContext.state !== "running") {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(
    frequency,
    audioContext.currentTime
  );

  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function playJumpSound() {
  playSound(480, 0.12);
}

function playCaughtSound() {
  playSound(180, 0.35, "sawtooth", 0.07);
}

function playBeatSound() {
  playSound(760, 0.22, "sine", 0.12);
}

function playSuccessSound() {
  playSound(523, 0.25);
  setTimeout(() => playSound(659, 0.25), 180);
  setTimeout(() => playSound(784, 0.4), 360);
}

function showMessage(text, duration = 1800) {
  message = text;
  messageUntil = Date.now() + duration;
}

// ==========================================
// TIMER AND BEST TIME
// ==========================================

function getElapsedTime() {
  if (!gameStartTime) return 0;
  if (runFinished) return finalElapsedTime;

  const endTime = isPaused ? pausedAt : Date.now();

  return Math.max(
    0,
    endTime - gameStartTime - totalPausedTime
  );
}

function formatTime(milliseconds) {
  const minutes = Math.floor(milliseconds / 60000);
  const seconds = Math.floor(milliseconds / 1000) % 60;
  const tenths = Math.floor((milliseconds % 1000) / 100);

  return `${minutes}:${String(seconds).padStart(2, "0")}.${tenths}`;
}

function updateTimer() {
  if (!timerDisplay || !gameStartTime) return;
  timerDisplay.textContent = formatTime(getElapsedTime());
}

function updateBestTime() {
  if (!bestTimeDisplay) return;

  try {
    const savedBest = localStorage.getItem("festivalRelayBestTime");

    bestTimeDisplay.textContent = savedBest
      ? `Best: ${formatTime(Number(savedBest))}`
      : "Best: --:--.-";
  } catch {
    bestTimeDisplay.textContent = "Best: --:--.-";
  }
}

function saveBestTime() {
  finalElapsedTime = getElapsedTime();
  runFinished = true;

  try {
    const savedBest = localStorage.getItem("festivalRelayBestTime");

    if (!savedBest || finalElapsedTime < Number(savedBest)) {
      localStorage.setItem(
        "festivalRelayBestTime",
        String(finalElapsedTime)
      );
    }
  } catch {
    console.warn("Best time could not be saved.");
  }

  updateBestTime();
  updateTimer();
}

// ==========================================
// WORLD WIDTH
// ==========================================

function getCurrentWorldWidth() {
  if (gameStage === "diwali") return WORLD_WIDTH;
  if (gameStage === "christmas") return CHRISTMAS_WORLD_WIDTH;
  if (gameStage === "newyear") return NEW_YEAR_WORLD_WIDTH;

  return SANKRANTI_WORLD_WIDTH;
}

// ==========================================
// LIVE HUD
// ==========================================

function updateLiveHUD() {
  const speed = Math.abs(player.velocityX || 0);
  const tension = Math.min(100, Math.round((speed / 5) * 100));

  if (tensionDisplay) {
    tensionDisplay.textContent = `Tension: ${tension}%`;
  }

  if (stageTitleDisplay) {
    const titles = {
      diwali: "DIWALI",
      christmas: "CHRISTMAS",
      newyear: "NEW YEAR",
      sankranti: "SANKRANTHI"
    };

    stageTitleDisplay.textContent = titles[gameStage];
  }

  if (progressDisplay) {
    let progress = 0;

    if (diwaliLantern.activated) progress = 1;
    if (christmasComplete) progress = 2;
    if (newYearComplete) progress = 3;
    if (sankrantiComplete) progress = 4;

    progressDisplay.textContent = `${progress}/4 LIGHTS`;
  }

  if (ruleChipDisplay) {
    const rules = {
      diwali: "Shift: Dim your flame",
      christmas: "Shift: Tap to brake",
      newyear: "Collect lanterns for jump boosts",
      sankranti: "Collect kites • Restore the Sun"
    };

    ruleChipDisplay.textContent = rules[gameStage];
  }

  if (cooldownDisplay) {
    if (gameStage === "diwali") {
      if (!rhythmActive) {
        cooldownDisplay.textContent = "E: Start rhythm";
      } else if (beatReady) {
        cooldownDisplay.textContent = "E: TAP NOW!";
      } else {
        cooldownDisplay.textContent = "E: Wait for beat";
      }
    } else if (gameStage === "christmas") {
      const remaining = Math.max(0, brakeCooldownUntil - Date.now());

      cooldownDisplay.textContent =
        Date.now() < brakeUntil
          ? "SHIFT: Braking"
          : remaining > 0
            ? `SHIFT: ${(remaining / 1000).toFixed(1)}s`
            : "SHIFT: Ready";
    } else if (gameStage === "newyear") {
      cooldownDisplay.textContent =
        `Jump boosts: ${getNewYearJumpBoosts()}`;
    } else {
      cooldownDisplay.textContent =
        `Energy: ${getSankrantiEnergy()}% | Kites: ${getSankrantiKiteCount()}/15`;
    }
  }
}

// ==========================================
// PAUSE / RESUME
// ==========================================

function togglePause() {
  if (!gameStarted || runFinished) return;

  isPaused = !isPaused;

  if (isPaused) {
    pausedAt = Date.now();

    Object.keys(keys).forEach(key => {
      keys[key] = false;
    });

    if (pauseButton) {
      pauseButton.textContent = "RESUME";
    }
  } else {
    totalPausedTime += Date.now() - pausedAt;
    pausedAt = 0;

    if (pauseButton) {
      pauseButton.textContent = "PAUSE";
    }

    lastFrameTime = 0;
    requestAnimationFrame(gameLoop);
  }

  drawGame();
}

if (pauseButton) {
  pauseButton.addEventListener("click", togglePause);
}

// ==========================================
// SOUND AND MOTION BUTTONS
// ==========================================

if (soundButton) {
  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled;

    soundButton.textContent = soundEnabled
      ? "Sound: ON"
      : "Sound: OFF";

    if (soundEnabled) startAudio();
  });
}

if (motionButton) {
  motionButton.addEventListener("click", () => {
    motionEnabled = !motionEnabled;

    motionButton.textContent = motionEnabled
      ? "Motion: ON"
      : "Motion: OFF";

    drawGame();
  });
}

// ==========================================
// MOBILE CONTROLS
// ==========================================

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const jumpBtn = document.getElementById("jumpBtn");
const dimBtn = document.getElementById("dimBtn");
const interactBtn = document.getElementById("interactBtn");

function setupTouchButton(button, key) {
  if (!button) return;

  button.addEventListener("pointerdown", event => {
    event.preventDefault();

    if (!gameStarted || isPaused || runFinished) return;

    keys[key] = true;
    button.classList.add("active");
    button.setPointerCapture(event.pointerId);
  });

  function release() {
    keys[key] = false;
    button.classList.remove("active");
  }

  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("lostpointercapture", release);
}

setupTouchButton(leftBtn, "ArrowLeft");
setupTouchButton(rightBtn, "ArrowRight");
setupTouchButton(dimBtn, "Shift");

if (dimBtn) {
  dimBtn.addEventListener("pointerdown", () => {
    if (gameStarted && !isPaused && gameStage === "christmas") {
      triggerBrake();
    }
  });
}

// ==========================================
// JUMP
// ==========================================

function jump() {
  if (!gameStarted || isPaused || runFinished) return;

  if (player.grounded) {
    player.velocityY = player.jumpPower;
    player.grounded = false;
    playJumpSound();
    return;
  }

  if (
    gameStage === "sankranti" &&
    consumeSankrantiExtraJump()
  ) {
    player.velocityY = player.jumpPower;
    player.grounded = false;
    playJumpSound();
    showMessage("Sankranthi magic jump!", 1000);
    return;
  }

  if (gameStage === "newyear" && consumeNewYearJumpBoost()) {
    player.velocityY = player.jumpPower;
    player.grounded = false;
    playJumpSound();

    showMessage(
      `Magic jump! ${getNewYearJumpBoosts()} boosts left`,
      1000
    );
  }
}

if (jumpBtn) {
  jumpBtn.addEventListener("pointerdown", event => {
    event.preventDefault();
    jump();
  });
}

// ==========================================
// INTERACTION
// ==========================================

function interact() {
  if (!gameStarted || isPaused || runFinished) return;

  if (gameStage === "diwali") {
    handleLanternInteraction();
  }
}

if (interactBtn) {
  interactBtn.addEventListener("pointerdown", event => {
    event.preventDefault();
    interact();
    interactBtn.classList.add("active");
  });

  interactBtn.addEventListener("pointerup", () => {
    interactBtn.classList.remove("active");
  });

  interactBtn.addEventListener("pointercancel", () => {
    interactBtn.classList.remove("active");
  });
}

// ==========================================
// DIWALI RHYTHM CHALLENGE
// ==========================================

function handleLanternInteraction() {
  if (diwaliLantern.activated) return;

  const playerCenter = player.x + player.width / 2;
  const lanternCenter = diwaliLantern.x + diwaliLantern.width / 2;
  const distance = Math.abs(playerCenter - lanternCenter);

  if (distance > 85) {
    showMessage("Move closer to the lantern!", 1200);
    return;
  }

  const now = Date.now();

  if (!rhythmActive) {
    rhythmActive = true;
    rhythmBeat = 0;
    beatReady = false;
    nextBeatTime = now + 1500;

    showMessage("Watch the glowing beat and listen!", 2500);
    return;
  }

  if (beatReady && now <= beatCueUntil) {
    beatReady = false;
    rhythmBeat++;

    playSound(950, 0.12, "sine", 0.09);

    if (rhythmBeat >= 3) {
      rhythmActive = false;
      rhythmBeat = 0;

      diwaliLantern.activated = true;

      revealStart = now;
      burstStart = now;

      stunDiwaliGuards();
      playSuccessSound();

      showMessage("Diwali Light Restored!", 2500);
      stageTransitionAt = now + 3000;
    } else {
      nextBeatTime = now + 1100;
      showMessage(`Great! ${rhythmBeat}/3 completed.`, 1000);
    }

    return;
  }

  if (!beatReady) {
    showMessage("Wait for the glowing beat!", 900);
  } else {
    showMessage("Too late! Wait for the next beat.", 1000);
    beatReady = false;
    nextBeatTime = now + 900;
  }
}

function updateRhythm() {
  if (!rhythmActive || beatReady) return;

  const now = Date.now();

  if (now >= nextBeatTime) {
    beatReady = true;
    beatCueUntil = now + 900;

    playBeatSound();

    showMessage(
      `BEAT ${rhythmBeat + 1} — TAP E NOW!`,
      900
    );
  }
}

// ==========================================
// FIREWORKS
// ==========================================

function drawFireworks() {
  if (!motionEnabled) return;

  const colors = [
    "#ff5c8a", "#ffd166", "#7df9ff",
    "#c77dff", "#80ed99"
  ];

  const positions = [
    { x: 150, y: 115 },
    { x: 420, y: 155 },
    { x: 690, y: 100 },
    { x: 830, y: 190 }
  ];

  positions.forEach((position, index) => {
    const cycle = (Date.now() + index * 650) % 3000;
    if (cycle > 1500) return;

    const progress = cycle / 1500;
    const radius = progress * 55;

    ctx.save();
    ctx.globalAlpha = 1 - progress;

    for (let i = 0; i < 18; i++) {
      const angle = Math.PI * 2 * i / 18;
      const x = position.x + Math.cos(angle) * radius;
      const y = position.y + Math.sin(angle) * radius;

      ctx.fillStyle = colors[i % colors.length];
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  });
}

// ==========================================
// PLAYER DRAWING
// ==========================================

function drawPlayer() {
  const x = player.x - cameraX;
  const y = player.y;

  const dimmed =
    gameStage === "diwali" && Boolean(keys["Shift"]);

  const flameMove = motionEnabled
    ? Math.sin(Date.now() / 180) * 3
    : 0;

  ctx.save();

  const gradient = ctx.createLinearGradient(
    x, y, x + player.width, y
  );

  gradient.addColorStop(0, "#d97706");
  gradient.addColorStop(0.5, "#ffe08a");
  gradient.addColorStop(1, "#f59e0b");

  ctx.shadowColor = "#ffb703";
  ctx.shadowBlur = dimmed ? 3 : 18;
  ctx.fillStyle = gradient;

  ctx.beginPath();
  ctx.roundRect(x + 5, y + 13, 25, 32, 7);
  ctx.fill();

  ctx.restore();

  ctx.fillStyle = "#35210b";

  ctx.beginPath();
  ctx.arc(x + 13, y + 25, 2, 0, Math.PI * 2);
  ctx.arc(x + 23, y + 25, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 18, y + 29, 4, 0.1, Math.PI - 0.1);
  ctx.strokeStyle = "#35210b";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.save();

  ctx.translate(x + 17, y + 12);
  ctx.rotate(flameMove * 0.025);

  ctx.shadowColor = "#ff8c00";
  ctx.shadowBlur = dimmed ? 2 : 15;
  ctx.globalAlpha = dimmed ? 0.35 : 1;
  ctx.fillStyle = "#ff7b00";

  ctx.beginPath();
  ctx.ellipse(0, -5, 7, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff176";

  ctx.beginPath();
  ctx.ellipse(0, -4, 3, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ==========================================
// DIWALI CHECKPOINT
// ==========================================

function activateCheckpoint() {
  if (checkpointActivated || player.x < 1500) return;

  checkpointActivated = true;
  checkpointX = 1500;

  showMessage("Checkpoint activated!");
}

function drawCheckpoint() {
  const x = checkpointX - cameraX;

  if (x < -30 || x > 930) return;

  ctx.save();

  ctx.strokeStyle = checkpointActivated ? "#80ed99" : "#ffd166";
  ctx.lineWidth = 3;
  ctx.shadowColor = ctx.strokeStyle;
  ctx.shadowBlur = 15;

  ctx.beginPath();
  ctx.moveTo(x, 440);
  ctx.lineTo(x, 365);
  ctx.stroke();

  ctx.fillStyle = ctx.strokeStyle;

  ctx.beginPath();
  ctx.moveTo(x, 365);
  ctx.lineTo(x + 28, 375);
  ctx.lineTo(x, 385);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px Arial";
  ctx.textAlign = "center";
  ctx.fillText("CHECKPOINT", x, 350);

  ctx.restore();
}

function respawnAtCheckpoint() {
  resetPlayer(checkpointX, 395);

  caughtUntil = Date.now() + 1800;
  caughtMessageUntil = Date.now() + 1800;

  const width = getCurrentWorldWidth();

  cameraX = Math.max(
    0,
    Math.min(width - canvas.width, checkpointX - 350)
  );
}

function handleGhostCaught() {
  if (Date.now() < caughtUntil) return;

  playCaughtSound();
  respawnAtCheckpoint();
}

// ==========================================
// DIWALI PLATFORMS AND EFFECTS
// ==========================================

function drawDiwaliPlatforms() {
  diwaliPlatforms.forEach(platform => {
    const x = platform.x - cameraX;

    if (x + platform.width < 0 || x > canvas.width) return;

    ctx.fillStyle = "#a64b32";
    ctx.fillRect(x, platform.y, platform.width, platform.height);

    ctx.fillStyle = "#ffd166";
    ctx.fillRect(x, platform.y, platform.width, 5);
  });
}

function drawDiwaliEffects() {
  if (!motionEnabled) return;

  const now = Date.now();

  if (revealStart > 0) {
    const progress = (now - revealStart) / 2200;

    if (progress >= 0 && progress < 1) {
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 12;
      ctx.shadowColor = "#ffd166";
      ctx.shadowBlur = 35;

      ctx.beginPath();
      ctx.arc(
        diwaliLantern.x - cameraX + 19,
        404,
        progress * 1000,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();
    }
  }

  if (burstStart > 0) {
    const progress = (now - burstStart) / 1200;

    if (progress >= 0 && progress < 1) {
      const colors = [
        "#ff5c8a", "#ffd166", "#7df9ff",
        "#c77dff", "#80ed99"
      ];

      ctx.save();
      ctx.globalAlpha = 1 - progress;

      for (let i = 0; i < 30; i++) {
        const angle = i * Math.PI * 2 / 30;
        const radius = progress * 110;

        ctx.fillStyle = colors[i % colors.length];

        ctx.beginPath();
        ctx.arc(
          diwaliLantern.x - cameraX + 19 +
            Math.cos(angle) * radius,
          404 + Math.sin(angle) * radius,
          4,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.restore();
    }
  }
}

function drawRhythmIndicator() {
  if (!rhythmActive) return;

  const x = diwaliLantern.x - cameraX + 19;
  const y = 295;

  ctx.save();
  ctx.textAlign = "center";
  ctx.font = "bold 17px Arial";

  if (beatReady) {
    const pulse = motionEnabled
      ? 1 + Math.sin(Date.now() / 65) * 0.16
      : 1;

    ctx.shadowColor = "#ffd166";
    ctx.shadowBlur = 30;
    ctx.strokeStyle = "#fff2a8";
    ctx.lineWidth = 7;

    ctx.beginPath();
    ctx.arc(x, y, 25 * pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.fillText("TAP E NOW!", x, y - 43);

    ctx.fillStyle = "#ffd166";
    ctx.fillText("BEAT " + (rhythmBeat + 1) + " / 3", x, y + 55);
  } else {
    const remaining = Math.max(0, nextBeatTime - Date.now());

    ctx.fillStyle = "#ffffff";
    ctx.fillText(
      "NEXT BEAT: " + (remaining / 1000).toFixed(1),
      x,
      y - 35
    );

    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

// ==========================================
// DIWALI HUD
// ==========================================

function drawDiwaliHUD() {
  ctx.save();

  ctx.fillStyle = "rgba(10, 12, 30, 0.7)";
  ctx.fillRect(12, 12, 245, 48);

  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 17px Arial";
  ctx.textAlign = "left";
  ctx.fillText("DIWALI - THE HIDDEN FLAME", 22, 32);

  ctx.fillStyle = "#ffffff";
  ctx.font = "12px Arial";
  ctx.fillText(
    keys["Shift"] ? "Flame: DIM" : "Flame: BRIGHT",
    22,
    49
  );

  ctx.restore();
}

// ==========================================
// SANKRANTHI HELPERS
// ==========================================

function handleSankrantiHaystacks() {
  if (!player.grounded) return;

  sankrantiPlatforms.forEach(platform => {
    if (platform.type !== "haystack") return;

    const playerBottom = player.y + player.height;

    const horizontallyOverlapping =
      player.x + player.width > platform.x &&
      player.x < platform.x + platform.width;

    const standingOnHaystack =
      Math.abs(playerBottom - platform.y) < 7;

    if (
      horizontallyOverlapping &&
      standingOnHaystack &&
      sankrantiState.haystackTimers[platform.x] === undefined
    ) {
      sankrantiState.haystackTimers[platform.x] = 110;
    }
  });
}

function updateSankrantiPlayerSpeed() {
  const baseSpeed = sankrantiBaseSpeed || player.speed || 4;

  if ("speed" in player) {
    player.speed = getSankrantiPlayerSpeed(baseSpeed);
  }
}

function restoreSankrantiPlayerSpeed() {
  if ("speed" in player) {
    player.speed = sankrantiBaseSpeed;
  }
}

function drawSankrantiScene() {
  drawSankrantiStage(ctx, cameraX, player);

  if (motionEnabled && sankrantiComplete) {
    drawFireworks();
  }
}

// ==========================================
// CHRISTMAS BRAKE
// ==========================================

function triggerBrake() {
  const now = Date.now();

  if (
    gameStage !== "christmas" ||
    isPaused ||
    runFinished ||
    now < brakeCooldownUntil
  ) return;

  brakeUntil = now + BRAKE_DURATION;
  brakeCooldownUntil = now + BRAKE_COOLDOWN;

  playSound(340, 0.12, "triangle", 0.08);
}

// ==========================================
// CHRISTMAS HUD
// ==========================================

function drawChristmasHUD() {
  const now = Date.now();

  const remaining = Math.max(
    0,
    brakeCooldownUntil - now
  );

  ctx.save();

  ctx.fillStyle = "rgba(5, 17, 40, 0.78)";
  ctx.fillRect(12, 12, 260, 72);

  ctx.fillStyle = "#b8f3ff";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "left";
  ctx.fillText("CHRISTMAS - FROZEN FINISH", 22, 34);

  ctx.fillStyle = "#ffffff";
  ctx.font = "13px Arial";
  ctx.fillText("Magical Gifts: " + getGiftCount() + " / 3", 22, 54);

  ctx.fillStyle = now < brakeUntil
    ? "#80edff"
    : remaining > 0
      ? "#a9b7ca"
      : "#8dffbd";

  const brakeText = now < brakeUntil
    ? "BRAKE ACTIVE"
    : remaining > 0
      ? "Brake cooldown: " + (remaining / 1000).toFixed(1) + "s"
      : "Shift: Brake Ready";

  ctx.fillText(brakeText, 22, 73);
  ctx.restore();
}

// ==========================================
// NEW YEAR HUD
// ==========================================

function drawNewYearHUD() {
  ctx.save();

  ctx.fillStyle = "rgba(12, 12, 48, 0.78)";
  ctx.fillRect(12, 12, 260, 85);

  ctx.fillStyle = "#ffe69a";
  ctx.font = "bold 17px Arial";
  ctx.textAlign = "left";
  ctx.fillText("NEW YEAR - MIDNIGHT CITY", 22, 34);

  ctx.fillStyle = "#ffffff";
  ctx.font = "13px Arial";
  ctx.fillText(
    "Lanterns: " + getNewYearLanternCount() + " / 5",
    22,
    56
  );

  ctx.fillStyle = "#9beaff";
  ctx.fillText(
    "Jump boosts: " + getNewYearJumpBoosts(),
    22,
    76
  );

  ctx.fillStyle = "#ffe69a";
  ctx.fillText(
    isMidnightReached() ? "12:00 - HAPPY NEW YEAR!" : "Reach the blue crystal!",
    22,
    92
  );

  ctx.restore();
}

// ==========================================
// NEW YEAR FIREWORKS
// ==========================================

function drawNewYearFireworks() {
  if (!isMidnightReached() || !motionEnabled) return;

  const colors = ["#ffd166", "#ff5c8a", "#7df9ff", "#c77dff"];

  for (let i = 0; i < 4; i++) {
    const cycle = (Date.now() + i * 600) % 1800;
    const progress = cycle / 1800;
    const radius = progress * 45;

    ctx.save();
    ctx.globalAlpha = 1 - progress;

    for (let j = 0; j < 16; j++) {
      const angle = Math.PI * 2 * j / 16;

      ctx.fillStyle = colors[j % colors.length];
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.arc(
        130 + i * 210 + Math.cos(angle) * radius,
        100 + (i % 2) * 70 + Math.sin(angle) * radius,
        3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.restore();
  }
}

// ==========================================
// MESSAGES
// ==========================================

function drawMessages() {
  if (Date.now() < messageUntil) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 19px Arial";
    ctx.textAlign = "center";
    ctx.shadowColor = "#0b1930";
    ctx.shadowBlur = 5;
    ctx.fillText(message, canvas.width / 2, 110);
    ctx.shadowBlur = 0;
  }

  if (Date.now() < caughtMessageUntil) {
    ctx.fillStyle = "#ff8a8a";
    ctx.font = "bold 17px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
      "A ghost caught you! Back to checkpoint.",
      canvas.width / 2,
      140
    );
  }
}

// ==========================================
// LAPTOP KEYBOARD GUIDE
// ==========================================

function drawKeyboardControls() {
  const x = canvas.width - 225;
  const y = 12;

  ctx.save();

  ctx.fillStyle = "rgba(5, 12, 35, 0.86)";
  ctx.fillRect(x, y, 213, 142);

  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, 213, 142);

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffd166";
  ctx.font = "bold 13px Arial";
  ctx.fillText("LAPTOP CONTROLS", x + 12, y + 20);

  ctx.fillStyle = "#ffffff";
  ctx.font = "12px Arial";

  ctx.fillText("A  - Move Left", x + 12, y + 42);
  ctx.fillText("D  - Move Right", x + 12, y + 60);
  ctx.fillText("SPACE  - Jump", x + 12, y + 78);
  ctx.fillText("SHIFT  - Special Ability", x + 12, y + 96);
  ctx.fillText("E  - Interact (Diwali)", x + 12, y + 114);
  ctx.fillText("P  - Pause | R  - Restart", x + 12, y + 132);

  ctx.restore();
}

// ==========================================
// CAMERA
// ==========================================

function updateCamera() {
  const width = getCurrentWorldWidth();

  cameraX = Math.max(
    0,
    Math.min(width - canvas.width, player.x - 350)
  );
}

// ==========================================
// DIWALI SCENE
// ==========================================

function drawDiwaliScene() {
  drawDiwaliBackground(ctx, cameraX);

  drawFireworks();
  drawDiwaliPlatforms();
  drawDiwaliDecorations(ctx, cameraX);
  drawCheckpoint();

  drawDiwaliGuards(ctx, cameraX);
  drawDiwaliLantern(ctx, cameraX);

  drawDiwaliEffects();
  drawRhythmIndicator();

  const distance = Math.abs(
    player.x + player.width / 2 -
    (diwaliLantern.x + diwaliLantern.width / 2)
  );

  if (!diwaliLantern.activated && distance < 85) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
      rhythmActive
        ? "Follow the glowing beat!"
        : "[E] START LIGHT RHYTHM",
      canvas.width / 2,
      355
    );
  }

  drawDiwaliHUD();
}

// ==========================================
// CHRISTMAS SCENE
// ==========================================

function drawChristmasScene() {
  drawChristmasBackground(ctx, cameraX);
  drawChristmasDecorations(ctx, cameraX);
  drawChristmasPlatforms(ctx, cameraX);
  drawChristmasGifts(ctx, cameraX);
  drawChristmasTree(ctx, cameraX);

  if (motionEnabled) {
    drawSnow(ctx);
    drawSnowstormOverlay(ctx);
  }

  drawChristmasHUD();

  if (getGiftCount() === 3) {
    ctx.fillStyle = "#aaffd0";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
      "All gifts collected! Reach the Christmas tree!",
      canvas.width / 2,
      110
    );
  }
}

// ==========================================
// NEW YEAR SCENE
// ==========================================

function drawNewYearScene() {
  drawNewYearBackground(ctx, cameraX);
  drawNewYearClockTower(ctx, cameraX);
  drawNewYearPlatforms(ctx, cameraX);
  drawNewYearLanterns(ctx, cameraX);
  drawNewYearObstacles(ctx, cameraX);
  drawNewYearCrystal(ctx, cameraX);
  drawNewYearPortal(ctx, cameraX);

  if (motionEnabled) {
    drawNewYearConfetti(ctx);
    drawNewYearFireworks();
  }

  drawNewYearHUD();

  if (!isMidnightReached() && player.x > 2550) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 15px Arial";
    ctx.textAlign = "center";
    ctx.fillText(
      "Touch the blue crystal to begin midnight!",
      canvas.width / 2,
      125
    );
  }

  if (isMidnightReached()) {
    ctx.fillStyle = "#ffe69a";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("HAPPY NEW YEAR!", canvas.width / 2, 125);
  }
}

// ==========================================
// PAUSE OVERLAY
// ==========================================

function drawPauseOverlay() {
  ctx.fillStyle = "rgba(3, 10, 25, 0.78)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "#7df9ff";
  ctx.shadowBlur = 20;
  ctx.font = "bold 42px Arial";
  ctx.fillText("GAME PAUSED", canvas.width / 2, 235);

  ctx.shadowBlur = 0;
  ctx.font = "18px Arial";
  ctx.fillStyle = "#b8f3ff";
  ctx.fillText(
    "Press P or Resume to continue",
    canvas.width / 2,
    275
  );
}

// ==========================================
// MAIN DRAW
// ==========================================

function drawGame() {
  if (sankrantiComplete && gameStage === "sankranti") {
    drawVictoryScreen();

    if (isPaused) {
      drawPauseOverlay();
    }

    return;
  }

  if (gameStage === "diwali") {
    drawDiwaliScene();
  } else if (gameStage === "christmas") {
    drawChristmasScene();
  } else if (gameStage === "newyear") {
    drawNewYearScene();
  } else {
    drawSankrantiScene();
  }

  drawMessages();
  drawPlayer();
  drawKeyboardControls();

  if (christmasComplete && gameStage === "christmas") {
    ctx.fillStyle = "rgba(3, 15, 35, 0.78)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.shadowColor = "#9cf4ff";
    ctx.shadowBlur = 25;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px Arial";

    ctx.fillText(
      "CHRISTMAS LIGHT RESTORED!",
      canvas.width / 2,
      220
    );

    ctx.shadowBlur = 0;
    ctx.font = "18px Arial";
    ctx.fillStyle = "#b8f3ff";

    ctx.fillText(
      "All 3 magical gifts collected!",
      canvas.width / 2,
      260
    );

    ctx.fillText(
      "Next: New Year - Midnight Celebration",
      canvas.width / 2,
      300
    );
  }

  if (newYearComplete && gameStage === "newyear") {
    ctx.fillStyle = "rgba(8, 5, 35, 0.84)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.shadowColor = "#ffd166";
    ctx.shadowBlur = 28;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 34px Arial";

    ctx.fillText("HAPPY NEW YEAR!", canvas.width / 2, 190);

    ctx.shadowBlur = 0;
    ctx.font = "bold 23px Arial";
    ctx.fillStyle = "#ffe69a";
    ctx.fillText(
      "NEW YEAR LIGHT RESTORED!",
      canvas.width / 2,
      235
    );

    ctx.font = "18px Arial";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(
      "Final festival: Sankranthi!",
      canvas.width / 2,
      280
    );
  }

  if (isPaused) {
    drawPauseOverlay();
  }
}

// ==========================================
// START CHRISTMAS STAGE
// ==========================================

function startChristmasStage() {
  gameStage = "christmas";

  resetChristmas();
  resetPlayer(80, 395);

  checkpointX = 80;
  checkpointActivated = false;

  cameraX = 0;

  brakeUntil = 0;
  brakeCooldownUntil = 0;

  stageTransitionAt = 0;
  treeWarningActive = false;

  showMessage(
    "Welcome to Christmas - Frozen Finish!",
    3000
  );

  playSuccessSound();
}

// ==========================================
// START NEW YEAR STAGE
// ==========================================

function startNewYearStage() {
  gameStage = "newyear";

  resetNewYear();
  resetPlayer(80, 395);

  checkpointX = 80;
  checkpointActivated = false;

  cameraX = 0;
  stageTransitionAt = 0;

  showMessage(
    "Welcome to New Year - Midnight City!",
    3000
  );

  playSuccessSound();
}

// ==========================================
// START SANKRANTHI STAGE
// ==========================================

function startSankrantiStage() {
  gameStage = "sankranti";

  resetSankranti();
  resetPlayer(80, 395);

  checkpointX = 80;
  checkpointActivated = false;

  cameraX = 0;
  stageTransitionAt = 0;

  sankrantiBaseSpeed = player.speed || 4;

  showMessage(
    "Final Festival: Sankranthi! Collect magical kites!",
    3500
  );

  playSuccessSound();
}

// ==========================================
// GAME LOOP
// ==========================================

function gameLoop(timestamp = 0) {
  if (!gameStarted || isPaused || runFinished) return;

  const delta = lastFrameTime
    ? Math.min((timestamp - lastFrameTime) / 16.67, 2)
    : 1;

  lastFrameTime = timestamp;

  // DIWALI -> CHRISTMAS
  if (
    gameStage === "diwali" &&
    stageTransitionAt > 0 &&
    Date.now() >= stageTransitionAt
  ) {
    startChristmasStage();
  }

  // CHRISTMAS -> NEW YEAR
  if (
    gameStage === "christmas" &&
    stageTransitionAt > 0 &&
    Date.now() >= stageTransitionAt
  ) {
    startNewYearStage();
  }

  // NEW YEAR -> SANKRANTHI
  if (
    gameStage === "newyear" &&
    newYearComplete &&
    stageTransitionAt > 0 &&
    Date.now() >= stageTransitionAt
  ) {
    startSankrantiStage();
  }

  // DIWALI
  if (gameStage === "diwali") {
    movePlayer(keys, diwaliPlatforms);

    activateCheckpoint();

    updateDiwaliGuards(
      player,
      Boolean(keys["Shift"]),
      handleGhostCaught,
      Date.now() < caughtUntil
    );

    updateRhythm();
  }

  // CHRISTMAS
  else if (gameStage === "christmas") {
    updateChristmas(delta);

    const now = Date.now();
    const braking = now < brakeUntil;
    const platforms = getChristmasCollisionPlatforms();

    movePlayer(keys, platforms, {
      iceMode: true,
      braking
    });

    updateCrumblingPlatforms(player, delta);

    const inSnowdrift = [
      500, 1120, 1780, 2350
    ].some(x =>
      player.x + player.width > x &&
      player.x < x + 95 &&
      player.grounded
    );

    if (inSnowdrift) {
      player.velocityX *= 0.92;
    }

    if (isSnowstormActive() && player.grounded) {
      player.velocityX *= 0.88;
    }

    if (collectChristmasGifts(player)) {
      playSuccessSound();
      showMessage("Magical gift collected!", 1300);
    }

    const nearChristmasTree = player.x + player.width > 2730;

    if (nearChristmasTree && getGiftCount() < 3) {
      if (!treeWarningActive) {
        showMessage("Collect all 3 magical gifts!", 2200);
        treeWarningActive = true;
      }
    } else {
      treeWarningActive = false;
    }

    if (!checkpointActivated && player.x >= 1500) {
      checkpointActivated = true;
      checkpointX = 1500;
      showMessage("Christmas checkpoint activated!");
    }

    if (isChristmasComplete(player) && !christmasComplete) {
      christmasComplete = true;
      stageTransitionAt = Date.now() + 3000;

      playSuccessSound();
      showMessage("Christmas Light Restored!", 2500);
    }
  }

  // NEW YEAR
  else if (gameStage === "newyear") {
    updateNewYear(delta);

    movePlayer(keys, getNewYearCollisionPlatforms());

    if (collectNewYearLanterns(player)) {
      playSuccessSound();

      showMessage(
        "Magic lantern collected! +2 jump boosts!",
        1600
      );
    }

    if (checkNewYearObstacleCollision(player)) {
      playCaughtSound();
      showMessage("Magic obstacle! Try again!", 1200);
    }

    if (updateNewYearCrystal(player)) {
      playSuccessSound();
      showMessage(
        "Blue crystal activated! Midnight is coming...",
        3000
      );
    }

    if (player.x >= 1500 && !checkpointActivated) {
      checkpointActivated = true;
      checkpointX = 1500;
      showMessage("New Year checkpoint activated!");
    }

    if (isMidnightReached() && !newYearComplete) {
      newYearComplete = true;
      stageTransitionAt = Date.now() + 2500;

      playSuccessSound();

      showMessage(
        "HAPPY NEW YEAR! Final stage: Sankranthi!",
        2500
      );
    }
  }

  // SANKRANTHI
  else if (gameStage === "sankranti") {
    updateSankranti(delta);

    updateSankrantiPlayerSpeed();

    const platforms = getSankrantiCollisionPlatforms();

    movePlayer(keys, platforms, {
      worldWidth: SANKRANTI_WORLD_WIDTH
    });

    handleSankrantiHaystacks();

    if (collectSankrantiKites(player) > 0) {
      playSuccessSound();
      showMessage(
        `Kites collected: ${getSankrantiKiteCount()}/15`,
        1200
      );
    }

    if (collectSankrantiPowerUps(player) > 0) {
      playSuccessSound();
      showMessage("Sankranthi power-up collected!", 1200);
    }

    const newCheckpoint = updateSankrantiCheckpoints(player);

    if (newCheckpoint) {
      checkpointX = newCheckpoint.x;
      checkpointActivated = true;
      showMessage("Sankranthi checkpoint reached!", 1600);
      playSound(650, 0.18);
    }

    if (checkSankrantiCollisions(player)) {
      playCaughtSound();
    }

    if (activateSankrantiSun(player)) {
      playSuccessSound();
      showMessage(
        "The Sun is restored! The village is glowing!",
        3000
      );
    }

    if (isSankrantiComplete() && !sankrantiComplete) {
      sankrantiComplete = true;

      playSuccessSound();
      saveBestTime();

      showMessage("Festival Relay Complete!", 3000);
    }
  }

  updateTimer();
  updateLiveHUD();
  updateCamera();
  drawGame();

  requestAnimationFrame(gameLoop);
}

// ==========================================
// KEYBOARD CONTROLS
// ==========================================

document.addEventListener("keydown", event => {
  const key = event.key;

  const normalized = key.length === 1
    ? key.toLowerCase()
    : key;

  if (["ArrowUp", "ArrowLeft", "ArrowRight", " "].includes(key)) {
    event.preventDefault();
  }

  if (normalized === "p" && !event.repeat) {
    togglePause();
    return;
  }

  if (normalized === "r" && !event.repeat && gameStarted) {
    window.location.reload();
    return;
  }

  if (!gameStarted || isPaused || runFinished) return;

  if (normalized === "e" && !keys["e"]) {
    interact();
  }

  if (key === "Shift" && !keys["Shift"]) {
    if (gameStage === "christmas") {
      triggerBrake();
    }
  }

  // A = Left, D = Right
  if (normalized === "a") {
    keys["ArrowLeft"] = true;
  }

  if (normalized === "d") {
    keys["ArrowRight"] = true;
  }

  keys[normalized] = true;

  if (
    key === " " ||
    key === "ArrowUp" ||
    normalized === "w"
  ) {
    if (!event.repeat) jump();
  }
});

document.addEventListener("keyup", event => {
  const key = event.key;

  const normalized = key.length === 1
    ? key.toLowerCase()
    : key;

  keys[normalized] = false;

  if (normalized === "a") {
    keys["ArrowLeft"] = false;
  }

  if (normalized === "d") {
    keys["ArrowRight"] = false;
  }
});

// ==========================================
// AUTO PAUSE WHEN WINDOW LOSES FOCUS
// ==========================================

window.addEventListener("blur", () => {
  Object.keys(keys).forEach(key => {
    keys[key] = false;
  });

  if (gameStarted && !isPaused && !runFinished) {
    togglePause();
  }

  lastFrameTime = 0;
});

// ==========================================
// START BUTTON
// ==========================================

if (startButton) {
  startButton.addEventListener("click", () => {
    if (gameStarted) return;

    startAudio();

    if (introScreen) {
      introScreen.style.display = "none";
    }

    if (gameScreen) {
      gameScreen.style.display = "block";
    }

    gameStarted = true;
    isPaused = false;

    startButton.textContent = "Game Running";

    gameStartTime = Date.now();
    pausedAt = 0;
    totalPausedTime = 0;
    finalElapsedTime = 0;
    runFinished = false;

    if (timerDisplay) {
      timerDisplay.textContent = "0:00.0";
    }

    if (pauseButton) {
      pauseButton.textContent = "PAUSE";
    }

    gameStage = "diwali";

    resetPlayer(80, 395);

    checkpointX = 80;
    checkpointActivated = false;

    caughtUntil = 0;
    caughtMessageUntil = 0;

    rhythmActive = false;
    rhythmBeat = 0;
    beatReady = false;
    nextBeatTime = 0;
    beatCueUntil = 0;

    message = "";
    messageUntil = 0;

    diwaliLantern.activated = false;

    revealStart = 0;
    burstStart = 0;

    brakeUntil = 0;
    brakeCooldownUntil = 0;

    stageTransitionAt = 0;

    christmasComplete = false;
    newYearComplete = false;
    sankrantiComplete = false;

    treeWarningActive = false;

    cameraX = 0;

    resetDiwaliGuards();
    resetChristmas();
    resetNewYear();
    resetSankranti();

    sankrantiBaseSpeed = player.speed || 4;

    lastFrameTime = 0;

    updateBestTime();
    updateLiveHUD();
    drawGame();

    requestAnimationFrame(gameLoop);
  });
}

// ==========================================
// INITIAL SETUP
// ==========================================

updateBestTime();
drawGame();

// ==========================================
// FINAL VICTORY SCREEN
// ==========================================

function drawVictoryScreen() {
  const w = canvas.width;
  const h = canvas.height;

  // Background
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#101747");
  sky.addColorStop(0.48, "#513b82");
  sky.addColorStop(1, "#ffb76b");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Golden glow
  const glow = ctx.createRadialGradient(
    w / 2, 125, 10,
    w / 2, 125, 190
  );

  glow.addColorStop(0, "rgba(255,245,180,0.95)");
  glow.addColorStop(0.35, "rgba(255,210,100,0.35)");
  glow.addColorStop(1, "rgba(255,210,100,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Sun
  ctx.fillStyle = "#fff1a8";
  ctx.beginPath();
  ctx.arc(w / 2, 125, 43, 0, Math.PI * 2);
  ctx.fill();

  // City skyline
  ctx.fillStyle = "#22264d";

  for (let i = 0; i < 15; i++) {
    const x = i * 75 - 15;
    const height = 65 + (i % 4) * 22;

    ctx.fillRect(x, 390 - height, 58, height);

    ctx.fillStyle = "#ffd978";

    for (let j = 0; j < 3; j++) {
      ctx.fillRect(x + 10 + j * 15, 405 - height, 6, 9);
      ctx.fillRect(x + 10 + j * 15, 425 - height, 6, 9);
    }

    ctx.fillStyle = "#22264d";
  }

  // Ground
  ctx.fillStyle = "#25294c";
  ctx.fillRect(0, 390, w, 110);

  // Diyas
  for (let i = 0; i < 5; i++) {
    const x = 65 + i * 100;

    ctx.fillStyle = "#ff9d42";
    ctx.beginPath();
    ctx.ellipse(x, 455, 19, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff1a8";
    ctx.beginPath();
    ctx.ellipse(x, 442, 5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Christmas tree
  const treeX = w - 115;

  ctx.fillStyle = "#176b50";

  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(treeX, 260 + i * 38);
    ctx.lineTo(treeX - 45 + i * 5, 330 + i * 30);
    ctx.lineTo(treeX + 45 - i * 5, 330 + i * 30);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = "#9a5b32";
  ctx.fillRect(treeX - 9, 415, 18, 30);

  const ornaments = ["#ff5c8a", "#ffd166", "#7df9ff"];

  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = ornaments[i % ornaments.length];
    ctx.beginPath();
    ctx.arc(
      treeX + (i % 2 === 0 ? -17 : 17),
      305 + i * 17,
      5,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Sankranthi kites
  const kiteColours = ["#ff5c8a", "#ffd166", "#7df9ff"];

  for (let i = 0; i < 3; i++) {
    const x = 120 + i * 115;
    const y = 85 + (i % 2) * 45;

    ctx.fillStyle = kiteColours[i];

    ctx.beginPath();
    ctx.moveTo(x, y - 17);
    ctx.lineTo(x + 13, y);
    ctx.lineTo(x, y + 17);
    ctx.lineTo(x - 13, y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.strokeStyle = "#ffe8b0";
    ctx.beginPath();
    ctx.moveTo(x, y + 17);
    ctx.lineTo(x + 8, y + 40);
    ctx.stroke();
  }

  // Fireworks
  const fireworkColours = [
    "#ffd166", "#ff5c8a", "#7df9ff", "#c77dff"
  ];

  for (let f = 0; f < 4; f++) {
    const fx = 190 + f * 180;
    const fy = 90 + (f % 2) * 45;

    for (let i = 0; i < 12; i++) {
      const angle = Math.PI * 2 * i / 12;

      ctx.fillStyle = fireworkColours[f];
      ctx.beginPath();
      ctx.arc(
        fx + Math.cos(angle) * 25,
        fy + Math.sin(angle) * 25,
        3,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  // Clear victory text panel
  const panelX = 40;
  const panelY = 185;
  const panelW = w - 80;
  const panelH = 205;

  ctx.fillStyle = "rgba(12, 15, 48, 0.90)";
  ctx.beginPath();
  ctx.roundRect(panelX, panelY, panelW, panelH, 18);
  ctx.fill();

  ctx.strokeStyle = "#ffd166";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Main title
  ctx.textAlign = "center";
  ctx.shadowColor = "#ffe66d";
  ctx.shadowBlur = 20;

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 32px Arial";
  ctx.fillText("THE LIGHT IS RESTORED!", w / 2, 230);

  ctx.shadowBlur = 0;

  // Subtitle
  ctx.fillStyle = "#fff2c2";
  ctx.font = "bold 16px Arial";
  ctx.fillText(
    "FOUR FESTIVALS. FOUR LIGHTS. ONE WORLD.",
    w / 2,
    260
  );

  // Festival message
  ctx.fillStyle = "#ffffff";
  ctx.font = "15px Arial";

  ctx.fillText(
    "Diwali's Brightness  |  Christmas's Joy",
    w / 2,
    298
  );

  ctx.fillText(
    "New Year's Hope  |  Sankranthi's Spirit",
    w / 2,
    324
  );

  // Final story line
  ctx.fillStyle = "#ffe69a";
  ctx.font = "bold 15px Arial";

  ctx.fillText(
    "Together, the four lights defeated the Winter Eclipse!",
    w / 2,
    356
  );
  // REPLAY AND EXIT BUTTONS
  const buttonY = h - 95;
  const buttonW = 150;
  const buttonH = 44;
  const replayX = w / 2 - 160;
  const exitX = w / 2 + 10;

  ctx.textAlign = "center";
  ctx.font = "bold 16px Arial";

  // Replay button
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.roundRect(replayX, buttonY, buttonW, buttonH, 10);
  ctx.fill();

  ctx.fillStyle = "#22264d";
  ctx.fillText("REPLAY", replayX + buttonW / 2, buttonY + 28);

  // Exit button
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(exitX, buttonY, buttonW, buttonH, 10);
  ctx.fill();

  ctx.fillStyle = "#22264d";
  ctx.fillText("EXIT", exitX + buttonW / 2, buttonY + 28);
  // Final time
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 17px Arial";

  ctx.fillText(
    "FINAL TIME: " + formatTime(finalElapsedTime),
    w / 2,
    480
  );
}
// ==========================================
// VICTORY SCREEN BUTTON ACTIONS
// ==========================================

canvas.addEventListener("click", event => {
  if (!sankrantiComplete || gameStage !== "sankranti") return;

  const rect = canvas.getBoundingClientRect();

  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  const mouseX = (event.clientX - rect.left) * scaleX;
  const mouseY = (event.clientY - rect.top) * scaleY;

  const buttonY = canvas.height - 95;
  const buttonW = 150;
  const buttonH = 44;

  const replayX = canvas.width / 2 - 160;
  const exitX = canvas.width / 2 + 10;

  // REPLAY
  if (
    mouseX >= replayX &&
    mouseX <= replayX + buttonW &&
    mouseY >= buttonY &&
    mouseY <= buttonY + buttonH
  ) {
    gameStarted = false;
    isPaused = false;

    if (startButton) {
      startButton.click();
    }

    return;
  }

    // EXIT - Return to intro screen
  if (
    mouseX >= exitX &&
    mouseX <= exitX + buttonW &&
    mouseY >= buttonY &&
    mouseY <= buttonY + buttonH
  ) {
    gameStarted = false;
    isPaused = false;
    runFinished = false;
    sankrantiComplete = false;
    lastFrameTime = 0;

    if (gameScreen) {
      gameScreen.style.display = "none";
    }

    if (introScreen) {
      introScreen.style.display = "block";
    }

    if (pauseButton) {
      pauseButton.textContent = "PAUSE";
    }

    if (startButton) {
      startButton.textContent = "START GAME";
    }

    return;
  }
  }
);