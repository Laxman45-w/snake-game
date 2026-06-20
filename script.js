 const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

const box = 20;
const canvasSize = 800;

let score = 0;

// Starting speed (good balance)
let speed = 120;

let snake = [
    {
        x: 20 * box,
        y: 20 * box
    }
];

let food = createFood();

let direction = "RIGHT";

document.addEventListener("keydown", changeDirection);

function changeDirection(event){

    const key = event.key;

    if(key === "ArrowUp" && direction !== "DOWN"){
        direction = "UP";
    }
    else if(key === "ArrowDown" && direction !== "UP"){
        direction = "DOWN";
    }
    else if(key === "ArrowLeft" && direction !== "RIGHT"){
        direction = "LEFT";
    }
    else if(key === "ArrowRight" && direction !== "LEFT"){
        direction = "RIGHT";
    }
}

function createFood(){

    return{
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
}

function restartGameLoop(){
    clearInterval(game);
    game = setInterval(draw, speed);
}

function draw(){

    // Background
    ctx.fillStyle = "#161616";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Food
    ctx.fillStyle = "#ff3333";

    ctx.beginPath();
    ctx.arc(
        food.x + box / 2,
        food.y + box / 2,
        box / 2.5,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Snake
    snake.forEach((part, index) => {

        ctx.fillStyle =
            index === 0
            ? "#00ff88"
            : "#33cc66";

        ctx.fillRect(
            part.x,
            part.y,
            box,
            box
        );

        ctx.strokeStyle = "#000";
        ctx.strokeRect(
            part.x,
            part.y,
            box,
            box
        );
    });

    let headX = snake[0].x;
    let headY = snake[0].y;

    if(direction === "UP") headY -= box;
    if(direction === "DOWN") headY += box;
    if(direction === "LEFT") headX -= box;
    if(direction === "RIGHT") headX += box;

    // Wall collision only
    if(
        headX < 0 ||
        headY < 0 ||
        headX >= canvasSize ||
        headY >= canvasSize
    ){
        clearInterval(game);

        alert(
            "Game Over!\n\nScore: " + score
        );

        location.reload();
        return;
    }

    const newHead = {
        x: headX,
        y: headY
    };

    // Eat food
    if(
        headX === food.x &&
        headY === food.y
    ){

        score++;
        scoreText.textContent = score;

        // Gradually increase speed
        if(speed > 60){
            speed -= 3;
            restartGameLoop();
        }

        food = createFood();
    }
    else{
        snake.pop();
    }

    // Snake CAN touch itself
    snake.unshift(newHead);
}

let game = setInterval(draw, speed);