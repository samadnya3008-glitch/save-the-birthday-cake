const levels = [
  {
    id: 1,
    title: "Challenge 1",
    description: "to get the first candle, you need to complete the first challenge. challenge 1: guess the number between 1 and 10.",
    type: "number",
    correct: 9,
    hint: "hint: it's a your birthday.",
    actionText: "Submit Guess",
  },
  {
    id: 2,
    title: "Challenge 2",
    description: "to get the second candle, you need to complete the second challenge. challenge 2: solve the riddle.\n\nI get shorter the more I help,\nand when my job is done,\nI disappear completely.\n\nWhat am I?",
    type: "choices",
    choices: ["A. A pencil", "B. A candle", "C. A ribbon", "D. A straw"],
    answer: "B",
  },
  {
    id: 3,
    title: "Challenge 3",
    description: "to get the third candle, you need to complete the third challenge. challenge 3: know your child.\n\nWhat is my favorite chocolate?",
    type: "choices",
    choices: ["A. Snickers", "B. dairy milk", "C. dark chocolate", "D. white chocolate"],
    answer: "C",
  },
  {
    id: 4,
    title: "Challenge 4",
    description: "to get the fourth candle, you need to complete the fourth challenge. challenge 4: solve the math problem.\nFind the next number: \n2, 6, 12, 20, 30, ?",
    type: "choices",
    choices: ["A. 36", "B. 42", "C. 48", "D. 54"],
    answer: "B",
  },
  {
    id: 5,
    title: "Challenge 5",
    description: "to get the fifth candle, you need to complete the fifth challenge. challenge 5: enter the password to unlock the final candle.",
    type: "password",
    answer: "BESTPAPA",
  },
];

const gameState = {
  currentLevel: 0,
  candles: 0,
  attemptsLeft: 5,
  finalPassword: "BESTPAPA",
};

const welcomeScreen = document.getElementById("welcome-screen");
const levelScreen = document.getElementById("level-screen");
const celebrationScreen = document.getElementById("celebration-screen");
const levelContent = document.getElementById("level-content");
const levelActions = document.getElementById("level-actions");
const candleCount = document.getElementById("candle-count");
const levelLabel = document.getElementById("level-label");
const startButton = document.getElementById("start-button");
const replayButton = document.getElementById("replay-button");
const popSound = document.getElementById("pop-sound");
const successSound = document.getElementById("success-sound");
const errorSound = document.getElementById("error-sound");

startButton.addEventListener("click", startGame);
replayButton.addEventListener("click", () => window.location.reload());

window.addEventListener("DOMContentLoaded", () => {
  loadAudio();
  createFireworks();
});

function loadAudio() {
  // Placeholder sound setup. Replace with local audio file paths if available.
  popSound.src = "";
  successSound.src = "";
  errorSound.src = "";
}

function playSound(element) {
  if (!element.src) return;
  element.currentTime = 0;
  element.play().catch(() => {});
}

function startGame() {
  welcomeScreen.classList.remove("active");
  levelScreen.classList.add("active");
  gameState.currentLevel = 0;
  gameState.candles = 0;
  gameState.attemptsLeft = 5;
  showNextLevel();
}

function showNextLevel() {
  const level = levels[gameState.currentLevel];
  if (!level) {
    showCelebration();
    return;
  }

  levelLabel.textContent = `Level ${level.id}`;
  candleCount.textContent = gameState.candles;
  levelContent.innerHTML = "";
  levelActions.innerHTML = "";

  const card = document.createElement("div");
  card.className = "card";

  const title = document.createElement("h2");
  title.textContent = level.title;
  card.appendChild(title);

  const description = document.createElement("p");
  description.textContent = level.description;
  card.appendChild(description);

  if (level.type === "number") {
    const input = document.createElement("input");
    input.type = "number";
    input.placeholder = "Enter a number";
    input.min = 1;
    input.max = 10;
    card.appendChild(input);

    const hint = document.createElement("div");
    hint.className = "small-text";
    hint.textContent = level.hint;
    hint.style.display = "none";
    card.appendChild(hint);

    let firstAttemptMade = false;
    let answered = false;
    const submitButton = document.createElement("button");
    submitButton.className = "button button-primary";
    submitButton.textContent = level.actionText;
    submitButton.addEventListener("click", () => {
      if (answered) return;
      const guess = Number(input.value.trim());
      if (guess === level.correct) {
        answered = true;
        submitButton.disabled = true;
        winLevel("You found the missing candle! 🎉");
      } else {
        if (!firstAttemptMade) {
          firstAttemptMade = true;
          hint.style.display = "block";
          showMessage("Wrong guess! Here is a helpful hint.", false);
        } else {
          showMessage("Try again! You can do it.", false);
        }
      }
    });
    card.appendChild(submitButton);
  }

  if (level.type === "choices") {
    const optionsWrapper = document.createElement("div");
    optionsWrapper.className = "options-grid";
    let answered = false;
    const choiceButtons = [];
    level.choices.forEach((choice) => {
      const button = document.createElement("button");
      button.className = "option-button";
      button.textContent = choice;
      choiceButtons.push(button);
      button.addEventListener("click", () => {
        if (answered) return;
        const selected = choice[0];
        const correct = selected === level.answer;
        if (correct) {
          answered = true;
          choiceButtons.forEach((btn) => (btn.disabled = true));
          winLevel("Correct! The next candle is yours.", true);
        } else {
          showMessage("Oops! That answer isn't right yet.", false);
        }
      });
      optionsWrapper.appendChild(button);
    });
    card.appendChild(optionsWrapper);
  }

  if (level.type === "password") {
    const passwordLabel = document.createElement("p");
    passwordLabel.textContent = "Enter the password to unlock the final candle.";
    card.appendChild(passwordLabel);

    const passwordField = document.createElement("input");
    passwordField.type = "text";
    passwordField.placeholder = "Enter the secret password";
    card.appendChild(passwordField);

    const statusText = document.createElement("div");
    statusText.className = "small-text";
    statusText.textContent = `Attempts left: ${gameState.attemptsLeft}`;
    card.appendChild(statusText);

    let answered = false;
    const submitButton = document.createElement("button");
    submitButton.className = "button button-primary";
    submitButton.textContent = "Submit";
    submitButton.addEventListener("click", () => {
      if (answered) return;
      const guess = passwordField.value.trim().toUpperCase();
      if (guess === gameState.finalPassword) {
        answered = true;
        submitButton.disabled = true;
        passwordField.disabled = true;
        winLevel("ACCESS GRANTED! 🎉", true);
      } else {
        gameState.attemptsLeft -= 1;
        statusText.textContent = `Attempts left: ${gameState.attemptsLeft}`;
        if (gameState.attemptsLeft === 4) {
          showMessage("❌ Wrong password! 💡 Hint 1: The password is 8 letters long.", false);
        } else if (gameState.attemptsLeft === 3) {
          showMessage("❌ Wrong password! 💡 Hint 2: It starts with 'b'.", false);
        } else if (gameState.attemptsLeft === 2) {
          showMessage("❌ Wrong password! 💡 Hint 3: It ends with 'papa'.", false);
        } else if (gameState.attemptsLeft === 1) {
          showMessage("❌ Wrong password! 💡 Hint 4: b e _ t p a p a", false);
        } else {
          showMessage("🚨 MISSION FAILED 🚨 The Birthday Vault remains locked. But... ❤️ You are still the BEST PAPA in the world! ❤️", false);
          submitButton.disabled = true;
          passwordField.disabled = true;
        }
        playSound(errorSound);
      }
    });
    card.appendChild(submitButton);
  }

  const messageBanner = document.createElement("div");
  messageBanner.id = "level-message";
  messageBanner.className = "message-banner";
  card.appendChild(messageBanner);

  levelContent.appendChild(card);
}

function winLevel(message, success = true) {
  gameState.candles += 1;
  candleCount.textContent = gameState.candles;
  showMessage(message, success);
  playSound(successSound);
  setTimeout(() => {
    gameState.currentLevel += 1;
    showNextLevel();
  }, 1200);
}

function showMessage(text, positive) {
  const messageBanner = document.getElementById("level-message");
  if (!messageBanner) return;
  messageBanner.textContent = text;
  messageBanner.className = `message-banner ${positive ? "positive" : "negative"}`;
  if (positive) {
    playSound(popSound);
  }
}


function showCelebration() {
  levelScreen.classList.remove("active");
  celebrationScreen.classList.add("active");
  createConfetti();
}

function createFireworks() {
  const fireworksContainer = document.querySelector(".fireworks");
  for (let i = 0; i < 16; i += 1) {
    const spark = document.createElement("div");
    spark.className = "firework-shape";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 60}%`;
    spark.style.background = `hsl(${Math.random() * 320 + 20}, 90%, 75%)`;
    spark.style.animationDuration = `${1.2 + Math.random() * 0.8}s`;
    fireworksContainer.appendChild(spark);
  }
}

function createConfetti() {
  const confettiCount = 40;
  const colors = ["#ff9dd5", "#fcf38a", "#8cddff", "#ffb05c", "#9d8dff"];

  for (let i = 0; i < confettiCount; i += 1) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.background = colors[i % colors.length];
    piece.style.left = `${Math.random() * 90 + 5}%`;
    piece.style.top = `${Math.random() * -20 - 5}%`;
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.width = `${Math.random() * 10 + 6}px`;
    piece.style.height = `${Math.random() * 10 + 6}px`;
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}
