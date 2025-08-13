let players = [];
let currentPlayerIndex = 0;
let timer;
let timeLeft = 30;
let shuffledMovies = [];

const wordDisplay = document.getElementById("wordDisplay");
const currentPlayerName = document.getElementById("currentPlayerName");
const timerDisplay = document.getElementById("timerDisplay");
const scoreboard = document.getElementById("scoreboard");

function goToPlayerSetup() {
  document.getElementById("rulesSection").style.display = "none";
  document.getElementById("playerSetup").style.display = "block";
}

function createPlayerInputs() {
  const count = parseInt(document.getElementById("playerCount").value);
  const inputArea = document.getElementById("playerInputs");
  inputArea.innerHTML = "";
  players = [];

  if (isNaN(count) || count < 1) {
    alert("Please enter a valid number of players.");
    return;
  }

  for (let i = 0; i < count; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.classList.add("player-name");
    input.placeholder = `Player ${i + 1} Name`;
    inputArea.appendChild(input);
  }

  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("beginGameBtn").style.display = "inline-block";
}

function startGame() {
  const inputs = document.querySelectorAll(".player-name");
  players = Array.from(inputs).map((input, index) => ({
    name: input.value || `Player ${index + 1}`,
    score: 0,
  }));

  if (players.length === 0) return;

  document.getElementById("playerSetup").style.display = "none";
  document.getElementById("beginGame").style.display = "none";
  document.getElementById("gameSection").style.display = "block";

  shuffleMovies();
  showNextTurn();
}

function shuffleMovies() {
  shuffledMovies = [...movies].sort(() => Math.random() - 0.5);
}

function showNextTurn() {
  clearInterval(timer);
  if (currentPlayerIndex >= players.length) currentPlayerIndex = 0;

  const player = players[currentPlayerIndex];
  currentPlayerName.textContent = `🎭 ${player.name}'s turn`;
  wordDisplay.textContent = shuffledMovies.pop() || "🎉 No more movies!";
  updateScoreboard();
  startTimer();
}

function startTimer() {
  timeLeft = 30;
  timerDisplay.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      nextPlayer(); // auto-skip
    }
  }, 1000);
}

function guessedCorrectly() {
  players[currentPlayerIndex].score++;
  nextPlayer();
}

function skipMovie() {
  nextPlayer();
}

function nextPlayer() {
  currentPlayerIndex = (currentPlayerIndex + 1) % players.length;
  showNextTurn();
}

function updateScoreboard() {
  scoreboard.innerHTML = "";
  players.forEach(player => {
    const li = document.createElement("li");
    li.textContent = `${player.name}: ${player.score} points`;
    scoreboard.appendChild(li);
  });
}

document.querySelector('#nextBtn').addEventListener('click', createPlayerInputs);

// This part will handle the button click as well as Enter key press
document.getElementById("nextBtn").addEventListener("click", createPlayerInputs);
document.getElementById("nextBtn").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    createPlayerInputs();
  }
});

// Listen for the Enter key on the input fields as well
document.getElementById("playerCount").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    createPlayerInputs();
  }
});
