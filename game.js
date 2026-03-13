const gameContainer = document.getElementById("game");
const startButton = document.getElementById("start");
const restartButton = document.getElementById("restart");
const stopButton = document.getElementById("stop");

let previousHoleId = null;
let score = 0;
let timeLeft = 20;
let scoreInterval = null;
let timeInterval = null;

function createHoles() {
  for (let i = 0; i < 9; i++) {
    const hole = document.createElement("div");
    hole.classList.add("hole");
    hole.id = i.toString();

    const mole = document.createElement("div");
    mole.classList.add("moles");

    mole.addEventListener("click", () => {
      score++;
      document.getElementById("playerScore").innerText = score;
      mole.style.display = "none";
    });

    hole.appendChild(mole);
    gameContainer.appendChild(hole);
  }
}

function showRandomMole() {
  hidePreviousMole();

  const randomIndex = Math.floor(Math.random() * 9);
  const randomHole = document.getElementById(randomIndex);
  const mole = randomHole.querySelector(".moles");

  mole.style.display = "block";
  previousHoleId = randomIndex;
}

function hidePreviousMole() {
  if (previousHoleId !== null) {
    const lastMole = document
      .getElementById(previousHoleId)
      .querySelector(".moles");
    lastMole.style.display = "none";
  }
}

function startTimer() {
  timeLeft = 20;
  document.getElementById("playerTime").innerText = `${timeLeft} sec`;

  timeInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("playerTime").innerText = `${timeLeft} sec`;
    if (timeLeft <= 0) {
      clearInterval(scoreInterval);
      clearInterval(timeInterval);
      hidePreviousMole();
      alert(`Game over! Your score: ${score}`);
    }
  }, 1000);
}

startButton.addEventListener("click", () => {
  score = 0;
  document.getElementById("playerScore").innerText = score;
  clearInterval(scoreInterval);
  clearInterval(timeInterval);

  scoreInterval = setInterval(showRandomMole, 1000);
  startTimer();
});
restartButton.addEventListener("click", () => {
  clearInterval(scoreInterval);
  clearInterval(timeInterval);
  score = 0;
  timeLeft = 20;
  document.getElementById("playerScore").innerText = score;
  document.getElementById("playerTime").innerText = `${timeLeft} sec`;
});

stopButton.addEventListener("click", () => {
  clearInterval(scoreInterval);
  clearInterval(timeInterval);
  hidePreviousMole();
});

window.onload = createHoles;
