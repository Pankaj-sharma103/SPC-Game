let userScore=0;
let compScore=0;
let choices = document.querySelectorAll(".choice");
let msg  = document.querySelector("#msg");

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");
let winner = document.querySelector("#finWinner");

const genCompChoice = () =>{
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
}

let drawGame = () =>{
    msg.innerText = "Game Draw! Play Again"
    msg.style.backgroundColor = "#081b31";
    drawSound.play();
}
// const finalWinner = () =>{
//     if(userScore || compScore === "10"){
//         choice.removeEventListener("click", callEvent);
//      }
// }
const showWinner = (userWin, userchoice, compChoice) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! Your ${userchoice} beats
        ${compChoice}`;
        msg.style.backgroundColor = "green";
        winSound.play();
    }else{
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText =`You lost. ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
        loseSound.play();
    }
     
     

}
const checkGameOver = () => {
     if(userScore === 1 || compScore === 1){
                winner.innerText="Play Again!";
                
            }
    if (userScore === 3 || compScore === 3) {
        choices.forEach((choice) => {
            choice.style.pointerEvents = "none"; // disables further clicking
            winner.innerText="Winner!";
            winner.style.backgroundColor = "pink";
        });

        if (userScore === 3) {
            msg.innerText = "🏆 Congratulations! You are the final winner!";
            msg.style.backgroundColor = "gold";
        } else {
            msg.innerText = "💻 Game Over! Computer wins!";
            msg.style.backgroundColor = "gray";
        }
    }
};


const playGame = (userchoice) => {
    const compChoice = genCompChoice();
let userWin = true;
if (userchoice === compChoice){
    //draw game;
    drawGame();
}else {
    if(userchoice === "rock"){
       userWin = compChoice === "paper"?false:true;
    }else if(userchoice === "paper" ){
        userWin = compChoice === "scissors"?false:true;
    }else{
        userWin = compChoice === "rock"?false:true;
    }
    showWinner(userWin, userchoice, compChoice);

}
 checkGameOver();

}

choices.forEach((choice)=>{
    console.log(choice);
     const callEvent = choice.addEventListener("click" , ()=>{
     const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});
const winSound = new Audio("win.mp3");
const loseSound = new Audio("lose.mp3");
const drawSound = new Audio("draw.mp3");