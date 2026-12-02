function getComputerChoice() {
    const choices = ["Rock", "Paper", "Scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}
function determineWinner(player, computer) {
    const p = player.charAt(0).toUpperCase() + player.slice(1).toLowerCase();
    const c = computer.charAt(0).toUpperCase() + computer.slice(1).toLowerCase();
    if (p === c) {
        return "Tie";
    }
    if (
        (p === "Rock" && c === "Scissors") ||
        (p === "Scissors" && c === "Paper") ||
        (p === "Paper" && c === "Rock")
    ) {
        return "Player";
    } else if (
        (c === "Rock" && p === "Scissors") ||
        (c === "Scissors" && p === "Paper") ||
        (c === "Paper" && p === "Rock")
        
    ) {
        return "Computer";
    } else {
        return "Invalid";
    }
}

function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    const winner = determineWinner(playerChoice, computerChoice);

    console.log(`Player chose: ${playerChoice} | Computer chose: ${computerChoice}`);

    if (winner === "Tie") {
        console.log("Result: It's a tie!\n");
    } else if (winner === "Player") {
        console.log(`Result: You win this round! (${playerChoice} beats ${computerChoice})\n`);
    } else if (winner === "Computer") {
        console.log(`Result: Computer wins this round! (${computerChoice} beats ${playerChoice})\n`);
    } else {
        console.log("Result: Invalid input! Please choose Rock, Paper, or Scissors.\n");
    }

    return winner;
}

function playMatch(playerChoices) {
    let playerScore = 0;
    let computerScore = 0;
    let roundNumber = 1;
    let choiceIndex = 0;

    console.log("=== STARTING ROCK-PAPER-SCISSORS MATCH (Best of 3) ===\n");

    while (playerScore < 2 && computerScore < 2 && choiceIndex < playerChoices.length) {
        console.log(`--- Round ${roundNumber} ---`);
        const playerChoice = playerChoices[choiceIndex];
        const winner = playRound(playerChoice);

        if (winner === "Player") {
            playerScore++;
        } else if (winner === "Computer") {
            computerScore++;
        }

        console.log(`Scoreboard -> Player: ${playerScore} | Computer: ${computerScore}\n`);
        roundNumber++;
        choiceIndex++;
    }

    console.log("=== FINAL MATCH RESULT ===");
    if (playerScore === 2) {
        console.log("Congratulations! You won the match!");
    } else if (computerScore === 2) {
        console.log("Computer won the match! Better luck next time.");
    } else {
        console.log("Match ended before someone reached 2 wins.");
    }
}

const playerMoves = ["Rock", "Paper", "Scissors", "Rock"];
playMatch(playerMoves);