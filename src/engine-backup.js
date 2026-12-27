import { player, movePlayer } from "./player.js";

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const startButton = document.getElementById("startButton");

const keys = {};
let gameStarted = false;

const platforms = [
  { x: 0, y: 440, width: 900, height: 60 },
  { x: 220, y: 370, width: 140, height: 18 },
  { x: 450, y: 310, width: 140, height: 18 },
  { x: 680, y: 370, width: 140, height: 18 }
];

// Mobile buttons
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const jumpBtn = document.getElementById("jumpBtn");

function setupTouchButton(button, key) {
  if (!button) return;

  button.addEventListener("pointerdown", event => {
    event.preventDefault();
    keys[key] = true;
    button.setPointerCapture(event.pointerId);
  });

  function releaseKey() {
    keys[key] = false;
  }

  button.addEventListener("pointerup", releaseKey);
  button.addEventListener("pointercancel", releaseKey);
  button.addEventListener("lostpointercapture", releaseKey);
}

setupTouchButton(leftBtn, "ArrowLeft");
setupTouchButton(rightBtn, "ArrowRight");

if (jumpBtn) {
  jumpBtn.addEventListener("pointerdown", event => {
    event.preventDefault();

    if (gameStarted && player.grounded) {
      player.velocityY = player.jumpPower;
      player.grounded = false;
    }
  });
}

// Background
function drawBackground() {
  const time = Date.now() / 1000;

  // Night sky gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, 500);
  gradient.addColorStop(0, "#080d2b");
  gradient.addColorStop(0.6, "#25245a");
  gradient.addColorStop(1, "#542b68");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 900, 500);

  // Twinkling stars
  for (let i = 0; i < 55; i++) {
    const x = (i * 137) % 900;
    const y = (i * 71) % 260;

    const glow = (Math.sin(time * 2 + i) + 1) / 2;
    const size = 1.5 + glow * 1.5;

    ctx.save();
    ctx.globalAlpha = 0.45 + glow * 0.55;
    ctx.shadowColor = "#ffffff";
    ctx.shadowBlur = 5 + glow * 12;
    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
  // Multiple simultaneous fireworks
  const colors = [
    "#ff5c8a",
    "#ffd166",
    "#7df9ff",
    "#c77dff",
    "#80ed99",
    "#ff9f1c",
    "#ffffff"
  ];

  for (let f = 0; f < 7; f++) {
    const cycle = (time + f * 0.65) % 5;

    if (cycle < 1.8) {
      const progress = cycle / 1.8;
      const radius = 8 + progress * 55;
      const opacity = 1 - progress;

      const centerX = 70 + f * 120;
      const centerY = 65 + (f % 3) * 55;

      for (let p = 0; p < 16; p++) {
        const angle = (Math.PI * 2 * p) / 16;

        const sparkX = centerX + Math.cos(angle) * radius;
        const sparkY = centerY + Math.sin(angle) * radius;

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.shadowColor = colors[f];
        ctx.shadowBlur = 15;
        ctx.fillStyle = colors[f];

        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }
  }
}
  
  
// Platforms
function drawPlatforms() {
  platforms.forEach(platform => {
    ctx.fillStyle = "#d97706";
    ctx.fillRect(
      platform.x,
      platform.y,
      platform.width,
      platform.height
    );

    ctx.fillStyle = "#fbbf24";
    ctx.fillRect(
      platform.x,
      platform.y,
      platform.width,
      5
    );
  });
}

// Player
function drawPlayer() {
  const x = player.x;
  const y = player.y;

  const time = Date.now() / 180;
  const flameMove = Math.sin(time) * 3;

  // Candle glow
  ctx.save();
  ctx.shadowColor = "#ffb703";
  ctx.shadowBlur = 18;

  // Golden candle body
  const bodyGradient = ctx.createLinearGradient(
    x, y, x + player.width, y
  );

  bodyGradient.addColorStop(0, "#d97706");
  bodyGradient.addColorStop(0.5, "#ffe08a");
  bodyGradient.addColorStop(1, "#f59e0b");

  ctx.fillStyle = bodyGradient;
  ctx.beginPath();
  ctx.roundRect(
    x + 5,
    y + 13,
    25,
    32,
    7
  );
  ctx.fill();

  ctx.restore();

  // Candle eyes
  ctx.fillStyle = "#35210b";

  ctx.beginPath();
  ctx.arc(x + 13, y + 25, 2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 23, y + 25, 2, 0, Math.PI * 2);
  ctx.fill();

  // Cute smile
  ctx.beginPath();
  ctx.arc(x + 18, y + 29, 4, 0.1, Math.PI - 0.1);
  ctx.strokeStyle = "#35210b";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Animated flame
  ctx.save();

  ctx.translate(x + 17, y + 12);
  ctx.rotate(flameMove * 0.025);

  ctx.shadowColor = "#ff8c00";
  ctx.shadowBlur = 15;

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

function drawGame() {
  drawBackground();
  drawPlatforms();
  drawPlayer();
}

function gameLoop() {
  if (!gameStarted) return;

  movePlayer(keys, platforms);
  drawGame();

  requestAnimationFrame(gameLoop);
}

// Keyboard controls
document.addEventListener("keydown", event => {
  keys[event.key] = true;

  if (
    ["ArrowUp", "ArrowLeft", "ArrowRight", " "].includes(event.key)
  ) {
    event.preventDefault();
  }

  if (
    (event.key === " " ||
      event.key === "ArrowUp" ||
      event.key === "w") &&
    player.grounded &&
    gameStarted
  ) {
    player.velocityY = player.jumpPower;
    player.grounded = false;
  }
});

document.addEventListener("keyup", event => {
  keys[event.key] = false;
});

// Start game
startButton.addEventListener("click", () => {
  if (gameStarted) return;

  gameStarted = true;
  startButton.textContent = "Game Running";

  drawGame();
  gameLoop();
});

// Initial screen
drawGame();
