let gameseq = [];
let userseq =[];

 let btns=['greenyellow','pink','skyblue','yellow'];
 let start=false;
 let level=0;
 let h3 = document.querySelector("h3");

 document.addEventListener("keypress",function(){
    if(start===false){
        start=true;
        levelup();
    }
 });

 function levelup(){
   userseq = [];
    level++;  
    h3.innerHTML = `level ${level}`;
     let randIndx = Math.floor(Math.random()*3);
     let randcolor = btns[randIndx];
     let randbtn = document.querySelector(`.${randcolor}`);
     gameseq.push(randcolor);
     btnflash(randbtn);
 }

 function checkans(idx){
   
    if(userseq[idx]=== gameseq[idx]){
        if(userseq.length == gameseq.length){
            setTimeout(levelup,1000);                //for making delay in between next level
        }
    }else{
        h3.innerHTML=`Game Over!<i> Your score was ${level}</i><br> Press any key to start.`;
        document.querySelector("body").style.background ="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor ="white";
        },300);
        reset();
    }
 }

 function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
 }

 function btnpress(){
    let btn= this;
    btnflash(btn);
    usercolour = btn.getAttribute("id");
    userseq.push(usercolour);
    checkans(userseq.length-1);
 }

 let allbtn = document.querySelectorAll(".btn");
 for(btn of allbtn){
    btn.addEventListener("click",btnpress);
 }

function reset(){
    start=false;
    userseq =[];
    gameseq =[];
    level =0;
 }