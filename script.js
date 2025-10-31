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
    let playerChoice = prompt("Enter \'1\' for rock, \'2\' for paper and \'3\' for scissors");
    if (playerChoice == 1) {
        return 'rock';
    } else if (playerChoice == 2) {
        return 'paper';
    } else {
        return 'scissors';
}
}

