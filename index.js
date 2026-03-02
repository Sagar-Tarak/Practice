console.log("Hello World!");

const getComputerChoice = () => {
  let choices = Math.floor(Math.random() * 3);

  if (choices === 1) {
    return "rock";
  } else if (choices === 2) {
    return "paper";
  } else {
    return "scissors";
  }
};

console.log(getComputerChoice());

const getHumanChoice = () => {
  let humanChoice = prompt("Please choose rock, paper, or scissors:");

  if (
    humanChoice === "rock" ||
    humanChoice === "paper" ||
    humanChoice === "scissors"
  ) {
    return humanChoice;
  }
};

console.log(getHumanChoice());

var humanScore = 0;
var computerScore = 0;

const playRound = (humanChoice, computerChoice) => {
  const human = humanChoice.toLowerCase();
  const computer = computerChoice;
  const youWin = `you win! ${human} beats ${computer}`;
  const youLose = `you lose! ${computer} beats ${human}`;

  if (human === computer) {
    console.log("It's a tie!");
  }

  if (
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper")
  ) {
    console.log(youWin);
    humanScore++;
    return youWin;
  } else {
    console.log(youLose);
    computerScore++;
    return youLose;
  }
};

function playGame() {
  let rounds = 5;

  for (let i = 0; i <= rounds; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  if (humanScore > computerScore) {
    return console.log(
      `You win the game! Final score: ${humanScore} - ${computerScore}`,
    );
  } else {
    return console.log(
      `You lose the game! Final score: ${humanScore} - ${computerScore}`,
    );
  }
}
