// "Write a function to randomly select Rock, Paper, or Scissors for the computer."
// "Implement game logic to compare user and computer choices and update scores accordingly."
// "Add a reset button that restores the game to its initial state."
// "Disable choice buttons after 5 rounds and display the final result."


const choices = ["Rock", "Paper", "Scissors"];
let userScore = 0;
let computerScore = 0;
let round = 1;
const maxRounds = 5;

// DOM Elements
const userScoreEl = document.getElementById("user-score");
const computerScoreEl = document.getElementById("computer-score");
const roundEl = document.getElementById("round");
const userChoiceEl = document.getElementById("user-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const resultEl = document.getElementById("result");
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");
const resetBtn = document.getElementById("reset");

function getComputerChoice() {
    return choices[Math.floor(Math.random() * 3)];
}

function updateScores() {
    userScoreEl.textContent = userScore;
    computerScoreEl.textContent = computerScore;
}

function updateRound() {
    roundEl.textContent = `Round ${round}/${maxRounds}`;
}

function showChoices(user, computer) {
    userChoiceEl.textContent = user;
    computerChoiceEl.textContent = computer;
}

function showResult(msg) {
    resultEl.textContent = msg;
}

function disableChoices(disabled) {
    rockBtn.disabled = disabled;
    paperBtn.disabled = disabled;
    scissorsBtn.disabled = disabled;
}

function playRound(userChoice) {
    if (round > maxRounds) return;

    const computerChoice = getComputerChoice();
    showChoices(userChoice, computerChoice);

    if (userChoice === computerChoice) {
        showResult("It's a draw!");
    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        userScore++;
        showResult("You win this round!");
    } else {
        computerScore++;
        showResult("Computer wins this round!");
    }

    updateScores();

    if (round === maxRounds) {
        endGame();
    } else {
        round++;
        updateRound();
    }
}

function endGame() {
    disableChoices(true);
    if (userScore > computerScore) {
        showResult("🎉 You win the game!");
    } else if (userScore < computerScore) {
        showResult("😞 Computer wins the game!");
    } else {
        showResult("It's a tie game!");
    }
}

rockBtn.addEventListener("click", () => playRound("Rock"));
paperBtn.addEventListener("click", () => playRound("Paper"));
scissorsBtn.addEventListener("click", () => playRound("Scissors"));
resetBtn.addEventListener("click", resetGame);

function resetGame() {
    userScore = 0;
    computerScore = 0;
    round = 1;
    updateScores();
    updateRound();
    showChoices("?", "?");
    showResult("Make your choice!");
    disableChoices(false);
}

// Initial setup
resetGame();