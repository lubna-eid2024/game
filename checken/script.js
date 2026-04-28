let container = document.getElementById(`container`); //div
let rocket = document.getElementById(`rocket`); //صاروخ
let shootSound = new Audio(`audio/kakaist-machine-gun-sfx-320986.mp3`);
let SpeedMovement = 10;
let rocketLeft = container.offsetWidth / 2;
let count = 0;
let sorce = document.getElementById(`score-board `);  
document.addEventListener(`keydown`, (e) => {
  let containerWidth = container.offsetWidth;
  let rocketWidth = rocket.offsetWidth;
  if (e.key === `ArrowLeft`) {
    if (rocketLeft > 0) {
      rocketLeft -= SpeedMovement;
    }
  }
  if (e.key === `ArrowRight`) {
    if (rocketLeft + rocketWidth < containerWidth) {
      rocketLeft += SpeedMovement;
    }
  }
  if (e.code === "Space") {
    shootSound.currentTime = 0;
    shootSound.play();
    fireBullet();
  }
  rocket.style.left = rocketLeft + `px`;
});
function createChecken() {
  let imgChecken = document.createElement(`img`);
  imgChecken.src = `img/download.jfif`;
  imgChecken.classList.add(`checken`);

  let maxWidth = container.offsetWidth - 50;
  let MaxHeight = container.offsetHeight / 2;
  let x = Math.floor(Math.random() * maxWidth);
  let y = Math.floor(Math.random() * MaxHeight);
  imgChecken.style.position = `absolute`;
  imgChecken.style.left = x + `px`;
  imgChecken.style.top = y + `px`;
  container.append(imgChecken);
  setTimeout(createChecken, 1000);
}
createChecken();
function fireBullet() {
  let bullet = document.createElement(`div`);
  bullet.classList.add(`bullet`);
  let bulletLeft = rocketLeft + rocket.offsetWidth / 2;
  let bulletTop = rocket.offsetTop;
  bullet.style.left = bulletLeft + `px`;
  bullet.style.top = bulletTop + `px`;
  let term = setInterval(() => {
    bulletTop -= 10;
    bullet.style.top = bulletTop + `px`;
    let chickens = document.querySelectorAll(".checken");

    chickens.forEach((chicken) => {
      let bReact = bullet.getBoundingClientRect();
      let cReact = chicken.getBoundingClientRect();
      if (
        bReact.top < cReact.bottom &&
        bReact.bottom > cReact.top &&
        bReact.left < cReact.right &&
        bReact.right > cReact.left
      ) {
        chicken.remove();
        bullet.remove();
        clearInterval(term);
        count++;
        sorce.innerText = `sorce:${count}`;
      }
    });
    if (bulletTop < 0) {
      clearInterval(term);
      bullet.remove();
    }
  }, 20);

  container.append(bullet);
}
