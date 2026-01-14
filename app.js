const board  = document.querySelector('.board');
const startBtn =document.querySelector('.btn-start')
const modal = document.querySelector(".modal");
const startGameModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartbtn = document.querySelector(".btn-restart");
const timer  = document.querySelector("#time");


let score = 0;
let hscore = 0;
let time = '00:00';


const blockHeight = 50 ;
const blockwidth = 50;

const cols = Math.floor(board.clientWidth/blockwidth);
const rows = Math.floor(board.clientHeight/blockHeight);

board.innerHTML="";
const blocks = [];
let snake =[
    {
        x:1 , y:3
    }
];
let direction="right";
let intervalId = null;
let timerId = null;
let food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}

for(let row = 0;row<rows;row++){
    for(let col =0;col<cols;col++){
        const block = document.createElement('div');
        block.classList.add("block");
        board.appendChild(block);
        // block.innerText=`${row}-${col}`;
        blocks[`${row}-${col}`] = block;

      
        
    }
}
// initialize score display
document.getElementById('score').innerText = `${score}`;
function render(){
    let head = null;
    blocks[`${food.x}-${food.y}`].classList.add("food");
    if(direction==="left"){
        head={x:snake[0].x,y:snake[0].y-1}//x-rows,y-cols
    } else if (direction==="right"){
        head={x:snake[0].x,y:snake[0].y+1}

    }else if(direction==="up"){
        head={x:snake[0].x-1,y:snake[0].y}

    }
    else if(direction==="down"){
        head={x:snake[0].x+1,y:snake[0].y}

    }


    if(head.x<0||head.x>=rows||head.y<0||head.y>=cols){
       
        clearInterval(intervalId);

        modal.style.display="flex";
        startGameModal.style.display="none";
        gameOverModal.style.display="flex";
        
       
        return;
    }


    if(head.x==food.x && head.y==food.y){//after eating food
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)};
        blocks[`${food.x}-${food.y}`].classList.add("food");
        Score();
        
        

        snake.unshift(head);

    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    snake.unshift(head);//add ele to start
    snake.pop();
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add("fill");
    })
}
startBtn.addEventListener("click",()=>{
    modal.style.display="none";
    intervalId = setInterval(()=>{render()},300);
    timerId = setInterval(()=>{
        let [min , sec] = time.split(':').map(Number);

        if(sec==59){
            min+=1;
            sec=0;
        }
        else{
            sec+=1;
        }
        time = `${min}:${sec}`;
        timer.innerText=time;


    },1000);


})
restartbtn.addEventListener("click",restart)
function restart(){
    
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    })
    //above for removing prev

    modal.style.display="none";
    direction="right";
    snake = [{ x : 1 , y : 3}];
    food = {x:Math.floor(Math.random()*rows),y:Math.floor(Math.random()*cols)}
    

    // ensure any previous interval is cleared before starting
    if(intervalId) clearInterval(intervalId);
    intervalId = setInterval(()=>{render()},300);

    // reset score 
  
    score = 0;
    time='00:00';
    document.getElementById('score').innerText = `${score}`;
    timer.innerText=time;
    // score++;
    // // console.log(score);
    // document.getElementById('score').innerText = `${score}`;







}

function Score(){
    score++;
    // console.log(score);
    document.getElementById('score').innerText = `${score}`;
    document.getElementById('high-score').innerText=`${highScore()}`;
    highScore();

    
}
function highScore(){
    
   
    if(score>hscore){
        hscore=score;

    }
        
    document.getElementById('high-score').innerText=`${hscore}`;

        


}

// intervalId = setInterval(() => {
   
   
//     render();
// },400);

addEventListener("keydown",(event)=>{
   if(event.key==="ArrowUp"){
    direction="up";
   }else if(event.key==="ArrowDown"){
    direction="down";
   }else if(event.key==="ArrowRight"){
    direction="right";
   }
   else if(event.key==="ArrowLeft"){
    direction="left";
   }
})


