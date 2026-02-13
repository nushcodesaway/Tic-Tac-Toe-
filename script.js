const board = document.getElementById("board");
const status = document.getElementById("status");
const onlineBox = document.getElementById("onlineBox");

let cells=[];
let currentPlayer="X";
let gameOver=false;
let mode=null;

const wins=[
 [0,1,2],[3,4,5],[6,7,8],
 [0,3,6],[1,4,7],[2,5,8],
 [0,4,8],[2,4,6]
];

function init(){
 board.innerHTML="";
 cells=Array(9).fill("");
 gameOver=false;
 currentPlayer="X";

 for(let i=0;i<9;i++){
  let c=document.createElement("div");
  c.className="cell";
  c.onclick=()=>clickCell(i);
  board.appendChild(c);
 }
}

function setMode(m){
 mode=m;
 resetGame();

 if(m==='single') status.innerText="You vs AI 🤖";
 if(m==='multi') status.innerText="Local Match 👯";
}

function clickCell(i){
 if(gameOver||cells[i]!== "") return;

 makeMove(i,currentPlayer);

 check();
}

function makeMove(i,p){
 cells[i]=p;
 board.children[i].innerText=p;
}

function check(){
 for(let p of wins){
  if(p.every(i=>cells[i]===currentPlayer)){
   status.innerText=currentPlayer+" Wins! 🎉💖";
   gameOver=true;
   return;
  }
 }

 if(cells.every(c=>c!=="")){
  status.innerText="Draw 😴💗";
  gameOver=true;
  return;
 }

 currentPlayer=currentPlayer==='X'?'O':'X';

 if(mode==='single' && currentPlayer==='O') setTimeout(ai,400);

 if(mode!=='online') status.innerText="Turn: "+currentPlayer+" ✨";
}

function ai(){
 let e=[];
 cells.forEach((c,i)=>{if(c==="")e.push(i)});
 let m=e[Math.floor(Math.random()*e.length)];
 makeMove(m,"O");
 check();
}



function resetGame(){
 init();
 gameOver=false;
}

init();
