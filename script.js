function getComputerChoice() {
  const choice = ["rock", "paper", "scissors"];
  const computerPick = choice[Math.floor(Math.random() * choice.length)];
  return computerPick;
}

function getHumanChoice() {
  return prompt("Enter a choice!").toLowerCase();
}

function playGame() {
  let computerScore = 0;
  let humanScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("Draw");
      return;
    }

    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`You win ! ${humanChoice} beats ${computerChoice}`);
    } else {
      computerScore++;
      console.log(`You lose ${computerChoice} beats ${humanChoice}`);
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`round ${i}`);
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();
    playRound(humanChoice, computerChoice);
  }

  console.log("Final Score:");
  console.log("Computer Score :", computerScore);
  console.log("Human Score :", humanScore);

  if (humanScore > computerScore) {
    console.log("🏆 You win the game!");
  } else if (humanScore < computerScore) {
    console.log("💻 Computer wins the game!");
  } else {
    console.log("🤝 It's a draw!");
  }
}

playGame();
