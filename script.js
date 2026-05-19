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