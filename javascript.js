function getComputerChoice(){
    let rPS = parseInt(Math.random() * 3);
    let computerChoice;
    if (rPS === 0){
        computerChoice = "Scissors";
    }
    else if(rPS === 1){
        computerChoice = "Paper";
    }
    else if(rPS === 2){
        computerChoice = "Rock";
    }
    return computerChoice;
}

function getPlayerChoice(){
    let userChoice;
    while(userChoice === undefined ){
        let userNumChoice = prompt("Enter rock, paper, or scissors"); 
        if(userNumChoice.toLowerCase() === "rock"){
            userChoice = "Rock";
        }
        else if(userNumChoice.toLowerCase() === "paper"){
            userChoice = "Paper";
        }
        else if(userNumChoice.toLowerCase() === "scissors"){
            userChoice = "Scissors";
        }
        else{
            userNumChoice = undefined;
        }
    }
    return userChoice;
}

function playRound(userChoice, computerChoice, playerScore, computerScore){
    if(userChoice === computerChoice){
        console.log("Its A Tie! You Both Pulled " + userChoice);
    }
    else if(userChoice[0] === "R" && computerChoice[0] === "S"){
        console.log("You Win! " + userChoice + " Beats " + computerChoice);
        playerScore++;
    } 
    else if(userChoice[0] === "P" && computerChoice[0] === "R"){
        console.log("You Win! " + userChoice + " Beats " + computerChoice);   
        playerScore++;
    }
    else if(userChoice[0] === "S" && computerChoice[0] === "P"){
        console.log("You Win! " + userChoice + " Beats " + computerChoice);
        playerScore++;
    }
    else if(userChoice[0] === "R" && computerChoice[0] === "P"){
        console.log("You Lose! " + computerChoice + " Beats " + userChoice);
        computerScore++;
    }
    else if(userChoice[0] === "P" && computerChoice[0] === "S"){
        console.log("You Lose! " + computerChoice + " Beats " + userChoice);
        computerScore++;
    }
    else if(userChoice[0] === "S" && computerChoice[0] === "R"){
        console.log("You Lose! " + computerChoice + " Beats " + userChoice);
        computerScore++;
    }
    return {playerScore: playerScore, computerScore: computerScore};
}

function playGame(){
    let playerScore = 0;
    let computerScore = 0;

    while(playerScore < 5 && computerScore < 5){
        let round = playRound(getPlayerChoice(), getComputerChoice(),playerScore,computerScore);
        playerScore = round.playerScore;
        computerScore = round.computerScore;
        console.log("Player Score: " + playerScore);
        console.log("Computer Score: " + computerScore);
    }
    if(playerScore > computerScore){
        console.log("YOU WIN!!")
    }
    else{
        console.log("You Lost :(");
    }
    
}

playGame();