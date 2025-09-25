let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");

const genCompuChoice=()=>{
    const options=["rock","paper","scissor"];
    const randomIndex=Math.floor(Math.random()*3);
    return options[randomIndex];
}
const msg=document.querySelector("#msg");
const user=document.querySelector("#user-score");
const computer=document.querySelector("#comp-score");

const drawGame=()=>{
    console.log("Game was Draw");
    msg.style.backgroundColor="black";
    msg.innerText="Its Draw";
}
const showWinner=(userwin,Userchoice,computerChoice)=>{
    if(userwin){
        console.log("You Win"); 
        // msg.innerText="You Win";
        msg.innerText=`You Win!, your ${Userchoice} beats ${computerChoice}`;
        msg.style.backgroundColor="green";
        userScore++;
        user.innerText=userScore;

    }else {
        // console.log("Comp Win");
        // msg.innerText="You Lose";
        msg.innerText=`You Lose!, ${computerChoice} beats your  ${Userchoice}`;
        msg.style.backgroundColor="red";
        compScore++;
        computer.innerText=compScore;
    }
}

const playgame=(Userchoice)=>{
    // console.log("user choice=",Userchoice);
    const computerChoice=genCompuChoice();
    // console.log("Computer choice is=",computerChoice);
    if(Userchoice==computerChoice){
        drawGame();
    }else {
        let userwin=true;
        if(Userchoice=="rock"){
            userwin=computerChoice=="paper"?false:true;
        }else if(Userchoice=="paper"){
            userwin=computerChoice=="scissor"?false:true;
        }else {
            userwin=computerChoice=="rock"?false:true;
        }
        showWinner(userwin,Userchoice,computerChoice);
    }
}


choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const Userchoice=choice.getAttribute("id");
        // console.log(Userchoice);
        playgame(Userchoice);
    })
})
