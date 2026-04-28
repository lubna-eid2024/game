let canvas = document.getElementById(`canvas`);
let shootSound = new Audio("audio/kakaist-machine-gun-sfx-320986.mp3");
console.log(shootSound);

let ctx = canvas.getContext(`2d`);
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let bullets = []; //الرصاص
let emenes = []; //الاعداء
let player = {
  x: canvas.width / 2 - 2.5,
  y: canvas.height - 100,
  width: 50,
  height: 50,
  speed: 10,
  color: `cyan`,
};
document.addEventListener(`keydown`, (e) => {
  if (e.key === `ArrowLeft` && player.x > 0) {
    player.x -= player.speed;
  }
  if (e.key === `ArrowRight` && player.x + player.width < canvas.width) {
    player.x += player.speed;
  }
  if (e.key === " ") {
    bullets.push({
      x: player.x + player.width / 2 - 2.5,
      y: player.y,
      width: 10,
      height: 20,
      speed: 7,
      color: `yellow`,
    });
    shootSound.currentTime = 0;
    shootSound.play();
  }
});
function createEmeny() {
  let size = 40;
  let xpostion = Math.random() * (canvas.width - size);
  let emeny = {
    x: xpostion,
    y: -size,
    width: size,
    height: size,
    speed: 3,
    color: `red`,
  };
  emenes.push(emeny);
}
setInterval(createEmeny, 1000);
createEmeny();
function update() {
  ctx.fillStyle = `black`;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
    // عدو
for (let index = 0; index < emenes.length; index++) {
    const e = emenes[index];
    e.y += e.speed
    ctx.fillStyle = e.color
    ctx.fillRect(e.x,
        e.y,
        e.width,
        e.height
    )
    if (e.y > canvas.height) {
        emenes.splice(index, 1)
        index--
        continue
        
    }
    //رصاص
 for (let i = 0; i < bullets.length; i++) {
   const d = bullets[i];
   if (
     d.x < e.x + e.width &&
     d.x + d.width > e.x &&
     d.y < e.y + e.height &&
     d.y + d.height > e.y 
   ) {
     emenes.splice(index, 1);
     bullets.splice(i, 1);
     index--; 
    break;
   }
    }
    if (
      player.x < e.x + e.width &&
      player.x + player.width > e.x &&
      player.y < e.y + e.height &&
      player.y + player.height > e.y
    ) {
      alert("Game Over! 💥");
      document.location.reload();
      return;
    }
}
  for (let i = 0; i < bullets.length; i++) {
    const b = bullets[i]; 
    b.y -= b.speed;
    ctx.fillStyle = b.color;
    ctx.fillRect(b.x, b.y, b.width, b.height);

    if (b.y < 0) {
      bullets.splice(i, 1);
      i--;
    }
  }

  requestAnimationFrame(update);
}
update();
