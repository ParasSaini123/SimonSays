let btns = document.querySelectorAll(".button");
let h2 = document.querySelector("h2");
let level =0;
let userSeq = [];
let gameSeq =[];
let Btns = ['red','yellow','purple','green'];
let start = false;

//Start Game
document.addEventListener('keypress',()=>{

        if(start == false){

            console.log("Game is Started!");
            start = true;
            levelUp();
        }
        
    })
//Blink Random button Logic
function Blinkran(btn){

btn.classList.add('randomC');
setTimeout(()=>{
btn.classList.remove("randomC");
},250)
}
function BlinkUser(btn){

btn.classList.add('actionC');
setTimeout(()=>{
btn.classList.remove("actionC");
},250)

}

//Click Button 
for(let btn of btns){
btn.addEventListener('click',btnPress)
}
function levelUp(){
userSeq =[];
        level++;
        h2.innerText = `Level: ${level}`;
        let ran = Math.floor(Math.random()*4);
        let blinkb =  Btns[ran];
      
        let ranBtn = document.querySelector(`.${blinkb}`);
          gameSeq.push(blinkb);
        console.log(gameSeq);
        Blinkran(ranBtn);
    }
    //Check Which Button Clicked
    
    function btnPress(){
BlinkUser(this);
let btn = this;
let Userbtn = btn.getAttribute('id');
userSeq.push(Userbtn);
console.log(userSeq)
checkAns(userSeq.length-1);

    }
    function checkAns(idx){

        // let idx = level-1;
        if(gameSeq[idx]=== userSeq[idx]){
           
            if(gameSeq.length == userSeq.length){

         setTimeout(levelUp ,1000);
            }
        }
        else{
          h2.innerText =    `Game Over! Press any Key To Restart your score is:${level}`;
          document.querySelector('body').style.backgroundColor = "red";
          setTimeout(()=>{
                document.querySelector('body').style.backgroundColor = "#66666e";

          },250)
          resetGame();
        }

    }
    function resetGame(){

gameSeq = [];
userSeq =[];
level = 0;
start = false;

    }