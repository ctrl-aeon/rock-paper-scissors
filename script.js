// function getComputerChoice(min, max) {
//     const minCeiled = Math.ceil(min);
//     const maxFloored = Math.floor(max);
//     let choiceAsDigit = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);

//     if (choiceAsDigit == 1) {
//         return "rock";
//     } else if (choiceAsDigit == 2) {
//         return "paper";
//     } else {
//         return "scissors"
//     }
// }

// the function above was way overengineered for this. i was just tinkering around with the docs and stumbled on that way of randomizing integers

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3)
    if (randomNumber == 0) {
        return 'rock';
    } else if (randomNumber == 1) {
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getPlayerChoice() {
    let choice = prompt("Enter \'r\' for rock, \'p\' for paper and \'s\' for scissors");
    choice = choice.toLowerCase();
    if (choice == 'r') {
        return 'rock';
    } else if (choice == 'p') {
        return 'paper';
    } else {
        return 'scissors';
    }
}

let playerScore = 0, computerScore = 0;

function playRound(playerChoice, computerChoice) {
    if (playerChoice == 'rock' && computerChoice == 'paper') {
        console.log(' You lose! Paper beats Rock');
        return 'computer';
    } else if (playerChoice == 'rock' && computerChoice == 'scissors') {
        console.log('You win! Rock beats Scissors.');
        return 'player';
    } else if (playerChoice == 'paper' && computerChoice == 'rock') {
        console.log('You Win! Paper beats Rock');
        return 'player';
    } else if (playerChoice == 'paper' && computerChoice == 'scissors') {
        console.log('You lose! Scissors beats Paper');
        return 'computer';
    } else if (playerChoice == 'scissors' && computerChoice == 'rock') {
        console.log('You lose! Rock beats Scissors.');
        return 'computer';
    } else if (playerChoice == 'scissors' && computerChoice == 'paper') {
        console.log('You win! Scissors beats Paper.');
        return 'player';
    } else {
        console.log('It\'s a draw!');
        return 'draw';
    }
}

let rock = document.querySelector('.rock');
let paper = document.querySelector('.paper');
let scissors = document.querySelector('.scissors');

function handleClick(playerChoice) {
    const computerChoice = getComputerChoice();
    console.log(`You: ${playerChoice}\nComputer: ${computerChoice}`)
    const winner = playRound(playerChoice, computerChoice);
    if (winner === 'player') playerScore++;
    else if (winner === 'computer') computerScore++;
    console.log(`Score: Player ${playerScore}, Computer ${computerScore}`);
}

rock.addEventListener('click', () => handleClick('rock'));
paper.addEventListener('click', () => handleClick('paper'));
scissors.addEventListener('click', () => handleClick('scissors'));

// function playGame() {
//     for (let round = 1; round < 6; round++) {
//         let playerSelection = getPlayerChoice();
//         let computerSelection = getComputerChoice();
//         console.log(`You: ${playerSelection}\nComputer: ${computerSelection}`);
        
//         let winner = playRound(playerSelection, computerSelection);
//         if (winner == 'player') {
//             playerScore += 1;
//         } else if (winner == 'computer') {
//             computerScore += 1;
//         }

//         console.log(`Score after round ${round}: Player ${playerScore}, Computer ${computerScore}`);
//     }
// }

// playGame();