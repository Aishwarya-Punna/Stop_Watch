/*
let refEle=document.getElementById('ref');
let milliSec=0;
    let second=0;
    let minute=0;
    let interval=null;
    let isTimeStrated=false;

function start(){
    
    isTimeStrated=true;
    interval =setInterval(()=>{
        
        refEle.innerText=`${minute} :  ${second} : ${milliSec}`;
        if(milliSec>=1000){
        second++;
        milliSec=0;
        console.log(second);
        }
        if(second>=60){
            minute++;
            second=0;
        }
    
   
    });

function stop(){
    clearInterval(interval);
    isTimerStarted=false;
}


function reset(){
    clearInterval(interval);
    second=0;
    milliSec=0;
    minute=0;
    refElem.innerText = `00 : 00 : 000`;
    isTimerStarted=false;
}

} */


let milSec=0;
let sec=0;
let min=0;
let refElem=document.getElementById("ref");
let interval=null;


let isTimerStarted=false;
function start(){
    if(isTimerStarted==true){
        return;
    }
    isTimerStarted=true;


    interval=setInterval(()=>{
        milSec+=100;
        let minZero=min>9?"":"0";
        let secZero=sec>9?"":"0";
        refElem.innerText=`${minZero}${min} : ${secZero}${sec} : ${milSec}`;
        if(milSec>=1000){
            sec++;
            milSec=0;
        }
             if(sec>=60){
            min++;
            sec=0;
        }
    },100);
}


function stop(){
    clearInterval(interval);
    isTimerStarted=false;
}


function reset(){
    clearInterval(interval);
    sec=0;
    milSec=0;
    min=0;
    refElem.innerText = `00 : 00 : 000`;
    isTimerStarted=false;
}

