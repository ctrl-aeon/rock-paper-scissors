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

// function getPlayerChoice() {
//     let choice = prompt("Enter \'r\' for rock, \'p\' for paper and \'s\' for scissors");
//     choice = choice.toLowerCase();
//     if (choice == 'r') {
//         return 'rock';
//     } else if (choice == 'p') {
//         return 'paper';
//     } else {
//         return 'scissors';
//     }
// }

let playerScore = 0, computerScore = 0;

function playRound(playerChoice, computerChoice) {
    if (playerChoice == 'rock' && computerChoice == 'paper') {
        winDrawLose('You lose! Paper beats Rock');
        return 'computer';
    } else if (playerChoice == 'rock' && computerChoice == 'scissors') {
        winDrawLose('You win! Rock beats Scissors.');
        return 'player';
    } else if (playerChoice == 'paper' && computerChoice == 'rock') {
        winDrawLose('You Win! Paper beats Rock');
        return 'player';
    } else if (playerChoice == 'paper' && computerChoice == 'scissors') {
        winDrawLose('You lose! Scissors beats Paper');
        return 'computer';
    } else if (playerChoice == 'scissors' && computerChoice == 'rock') {
        winDrawLose('You lose! Rock beats Scissors.');
        return 'computer';
    } else if (playerChoice == 'scissors' && computerChoice == 'paper') {
        winDrawLose('You win! Scissors beats Paper.');
        return 'player';
    } else {
        winDrawLose('It\'s a draw!');
        return 'draw';
    }
}

let rock = document.querySelector('.rock');
let paper = document.querySelector('.paper');
let scissors = document.querySelector('.scissors');

function handleClick(playerChoice) {
    const computerChoice = getComputerChoice();
    appendResult(`You: ${playerChoice}\nComputer: ${computerChoice}`)
    const winner = playRound(playerChoice, computerChoice);
    if (winner === 'player') playerScore++;
    else if (winner === 'computer') computerScore++;
    appendResult(`Score: Player ${playerScore}, Computer ${computerScore}`);

    if (playerScore === 5) declareWinner('Congratulations! You have won the round');
    else if (computerScore === 5) declareWinner('Commiseration! You have lost the round');

//     if (playerScore === 5) {
//         winner.textContent = 'Congratulations! You have won the round';
//     } else if (computerScore === 5) {
//         winner.textContent = 'Commiseration! You have lost the round';
// }
}

rock.addEventListener('click', () => handleClick('rock'));
paper.addEventListener('click', () => handleClick('paper'));
scissors.addEventListener('click', () => handleClick('scissors'));

let resultsDiv = document.querySelector('#results');
let score = document.createElement('p');
let win = document.createElement('p');

function winDrawLose(message1) {
    win.textContent = message1;
    resultsDiv.appendChild(win);
}

function appendResult(message2) {
    score.textContent = message2;
    resultsDiv.appendChild(score);
}

let winner = document.createElement('p');

function declareWinner(text) {
    winner.textContent = text;
    resultsDiv.appendChild(winner);
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
}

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