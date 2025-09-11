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


