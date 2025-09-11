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
}

function getHumanChoice(){
    let userChoice;
    while(userChoice === undefined ){
        let userNumChoice = prompt("Enter 1 for rock, 2 for paper, and 3 for scissors"); 
        if(userNumChoice === "1"){
            userChoice = "Rock";
        }
        else if(userNumChoice === "2"){
            userChoice = "Paper";
        }
        else if(userNumChoice === "3"){
            userChoice = "Scissors";
        }
        else{
            userNumChoice = undefined;
        }
    }
}

function playRPS(){
    let playerScore = 0;
    let computerScore = 0;
}

