// console.log("Hello World!");
//
// const getComputerChoice = () => {
//   const choices = ["rock", "paper", "scissors"];
//   return choices[Math.floor(Math.random() * choices.length)];
// };
//
// console.log(getComputerChoice());
//
// const getHumanChoice = () => {
//   let humanChoice = prompt("Please choose rock, paper, or scissors:");
//
//   if (!humanChoice) return null;
//
//   humanChoice = humanChoice.toLowerCase();
//
//   if (
//     humanChoice === "rock" ||
//     humanChoice === "paper" ||
//     humanChoice === "scissors"
//   ) {
//     return humanChoice;
//   }
// };
//
// console.log(getHumanChoice());
//
// var humanScore = 0;
// var computerScore = 0;
//
// const playRound = (humanChoice, computerChoice) => {
//   const human = humanChoice.toLowerCase();
//   const computer = computerChoice;
//   const youWin = `you win! ${human} beats ${computer}`;
//   const youLose = `you lose! ${computer} beats ${human}`;
//
//   if (human === computer) {
//     console.log("It's a tie!");
//     return "it's a tie!";
//   }
//
//   if (
//     (human === "rock" && computer === "scissors") ||
//     (human === "paper" && computer === "rock") ||
//     (human === "scissors" && computer === "paper")
//   ) {
//     console.log(youWin);
//     humanScore++;
//     return youWin;
//   } else {
//     console.log(youLose);
//     computerScore++;
//     return youLose;
//   }
// };
//
// function playGame() {
//   let rounds = 5;
//
//   for (let i = 0; i < rounds; i++) {
//     const humanChoice = getHumanChoice();
//     const computerChoice = getComputerChoice();
//     playRound(humanChoice, computerChoice);
//   }
//
//   if (humanScore > computerScore) {
//     return console.log(
//       `You win the game! Final score: ${humanScore} - ${computerScore}`,
//     );
//   } else {
//     return console.log(
//       `You lose the game! Final score: ${humanScore} - ${computerScore}`,
//     );
//   }
// }
//
// playGame();
//
const readline = require("readline");

function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

const randomNumber = generateRandomNumber();

// console.log(`Generated random number: ${randomNumber}`);

const guess = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

guess.question("Enter Your Guess ?", (name) => {
  guess.close();

  if (guess === randomNumber) {
    console.log("Congratulations! You guessed the number correctly.");
  } else if (guess < randomNumber) {
    console.log("Too low! Try again.");
  } else {
    console.log("Too high! Try again.");
  }
});
