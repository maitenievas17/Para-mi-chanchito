<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Nuestra Historia 💖</title>

<style>
body { margin:0; overflow:hidden; background:#111; font-family:Arial; }
canvas { display:block; }

/* UI */
#ui {
 position:absolute;
 top:10px;
 left:10px;
 color:white;
 font-size:20px;
}

/* CONTROLES */
#controls {
 position:fixed;
 bottom:20px;
 width:100%;
 display:flex;
 justify-content:center;
 gap:20px;
}

button {
 font-size:20px;
 padding:15px;
 border-radius:50%;
 border:none;
 background:#ff4d6d;
 color:white;
}
</style>
</head>

<body>

<canvas id="game"></canvas>

<div id="ui">💖 <span id="score">0</span></div>

<div id="controls">
<button ontouchstart="jump()">⬆️</button>
<button ontouchstart="shoot()">💥</button>
</div>

<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* VARIABLES */
let gravedad = 0.7;
let velocidad = 6;
let score = 0;

/* PLAYER */
let player = {
 x: 100,
 y: canvas.height - 150,
 w: 50,
 h: 50,
 vy: 0,
 jumping: false
};

/* ARRAYS */
let obstacles = [];
let coins = [];
let bullets = [];
let boss = null;

/* FRASES */
let frases = [
 "Sos mi compañerito de vida 🥺💖",
 "Siempre vos y yo contra el mundo 🐷",
 "Tus besitos son mágicos ✨",
 "Te amo muchísimo mi amor",
 "Sos mi lugar seguro 💕",
 "Mi gordito hermoso 🐷",
 "Te elegiría siempre 💖"
];

/* FRASES EN PANTALLA */
setInterval(() => {
 let f = document.createElement("div");
 f.innerText = frases[Math.floor(Math.random()*frases.length)];
 f.style.position="absolute";
 f.style.left=Math.random()*window.innerWidth+"px";
 f.style.top=Math.random()*window.innerHeight+"px";
 f.style.color="white";
 f.style.opacity="0";
 f.style.transition="1s";

 document.body.appendChild(f);

 setTimeout(()=>f.style.opacity="1",100);
 setTimeout(()=>f.remove(),3000);
},3000);

/* SALTO */
function jump() {
 if (!player.jumping) {
  player.vy = -14;
  player.jumping = true;
 }
}

/* DISPARO */
function shoot() {
 bullets.push({ x: player.x + 40, y: player.y + 20 });
}

/* OBSTÁCULOS */
setInterval(() => {
 obstacles.push({
  x: canvas.width,
  y: canvas.height - 100,
  w: 40,
  h: 40
 });
}, 1200);

/* MONEDAS */
setInterval(() => {
 coins.push({
  x: canvas.width,
  y: Math.random() * (canvas.height - 200),
  r: 10
 });
}, 1000);

/* BOSS */
setTimeout(() => {
 boss = {
  x: canvas.width,
  y: canvas.height - 120,
  w: 90,
  h: 90,
  vida: 20
 };
}, 20000);

/* LOOP */
function gameLoop() {
 ctx.clearRect(0, 0, canvas.width, canvas.height);

 /* SUELO */
 ctx.fillStyle = "#222";
 ctx.fillRect(0, canvas.height - 80, canvas.width, 80);

 /* PLAYER */
 player.y += player.vy;
 player.vy += gravedad;

 if (player.y >= canvas.height - 150) {
  player.y = canvas.height - 150;
  player.jumping = false;
 }

 ctx.fillStyle = "pink";
 ctx.fillRect(player.x, player.y, player.w, player.h);

 /* OBSTÁCULOS */
 obstacles.forEach((o, i) => {
  o.x -= velocidad;

  ctx.fillStyle = "black";
  ctx.fillRect(o.x, o.y, o.w, o.h);

  if (
   player.x < o.x + o.w &&
   player.x + player.w > o.x &&
   player.y < o.y + o.h &&
   player.y + player.h > o.y
  ) {
   alert("Chocolatito 😢 intentá otra vez mi amor");
   location.reload();
  }
 });

 /* MONEDAS */
 coins.forEach((c, i) => {
  c.x -= velocidad;

  ctx.beginPath();
  ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
  ctx.fillStyle = "gold";
  ctx.fill();

  if (
   player.x < c.x + 10 &&
   player.x + 50 > c.x - 10 &&
   player.y < c.y + 10 &&
   player.y + 50 > c.y - 10
  ) {
   score++;
   document.getElementById("score").innerText = score;
   coins.splice(i, 1);
  }
 });

 /* BALAS */
 bullets.forEach((b, i) => {
  b.x += 12;

  ctx.fillStyle = "red";
  ctx.fillRect(b.x, b.y, 10, 5);

  if (boss) {
   if (
    b.x < boss.x + boss.w &&
    b.x + 10 > boss.x &&
    b.y < boss.y + boss.h &&
    b.y + 5 > boss.y
   ) {
    boss.vida--;
    bullets.splice(i, 1);
   }
  }
 });

 /* BOSS */
 if (boss) {
  boss.x -= 3;

  ctx.fillStyle = "purple";
  ctx.fillRect(boss.x, boss.y, boss.w, boss.h);

  if (boss.vida <= 0) {
   alert("🎆 Feliz año mi amor 💖\nTe amo, soy tu compañera de vida 🥺");
   location.reload();
  }
 }

 requestAnimationFrame(gameLoop);
}

gameLoop();
</script>

</body>
</html>
