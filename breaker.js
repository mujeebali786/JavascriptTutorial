const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const Paddle_Width = 100;
const Paddle_Height = 20;
const Paddle_Margin_top = 15;  // Change margin to top
// const Paddle_Margin_bottom = 40;
const brickRowCount = 3;
const brickColumnCount = 5;
const brickWidth = 78;
const brickHeight = 20;
const brickPadding = 7;
const brickOffsetTop = 405;
const brickOffsetLeft = 10;
const Ball_Radius = 9;
let score = 0;
let x = canvas.width / 2;
let y = canvas.height - 30;

let bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1};
        // console.log(x);
    };
};

function drawBricks() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status == 1) {  // Only draw active bricks
                let brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
                let brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
                bricks[c][r].x = brickX; // Update the x position
                bricks[c][r].y = brickY; // Update the y position
                ctx.beginPath();
                ctx.rect(brickX, brickY, brickWidth, brickHeight);
                ctx.fillStyle = "#0095DD";
                ctx.fill();
                ctx.strokeStyle = "blue";
                ctx.stroke();
                ctx.closePath();
                // console.log(brickX);
            }
        }
    }
};

function collisionDetection() {
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            let b = bricks[c][r];
            if (b.status == 1) {  // Only check active bricks
                let brickX = b.x;
                let brickY = b.y;

                if (
                    ball.x > brickX &&
                    ball.x < brickX + brickWidth &&
                    ball.y > brickY &&
                    ball.y < brickY + brickHeight
                ) {
                    // dy = -dy;  // Reverse the ball direction
                    ball.dy = -Math.abs(ball.dy);  // Reverse the direction to go upwards
                    b.status = 0; //or b.status = false // Break the brick
                    score++;
                    if (score == brickRowCount * brickColumnCount) {
                        alert("YOU WIN, CONGRATS!");
                        document.location.reload();
                        // clearInterval(interval); // Needed for Chrome to end game
                        return;  // Stop checking further bricks
                    }
                }
            }
        }
    }
};

let LIFE = 1;
let leftArrow = false;
let rightArrow = false;

const paddle = {
    x: canvas.width / 2 - Paddle_Width / 2,
    y: Paddle_Margin_top,  // Move paddle to top
    //     y: cvs.height - Paddle_Margin_bottom - Paddle_Height,
    width: Paddle_Width,
    height: Paddle_Height,
    dx: 5, // paddle speed
};

function drawPaddle() {
    ctx.fillStyle = "pink";
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.strokeStyle = "purple";
    ctx.strokeRect(paddle.x, paddle.y, paddle.width, paddle.height);
};

document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
        leftArrow = true;
    } else if (event.key === "ArrowRight") {
        rightArrow = true;
    }
});

document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowLeft") {
        leftArrow = false;
    } else if (event.key === "ArrowRight") {
        rightArrow = false;
    }
});

function movePaddle() {
    if (rightArrow && paddle.x + paddle.width < canvas.width) {
        paddle.x += paddle.dx;

    } else if (leftArrow && paddle.x > 0) {
        paddle.x -= paddle.dx;
    }
    // console.log(leftArrow && paddle.x > 0);
};

const ball = {
    x: canvas.width / 2,
    y: paddle.y + paddle.height + Ball_Radius + 5, // Start ball just below the paddle
    radius: Ball_Radius,
    dx: 3 * (Math.random() * 2 - 1),
    dy: 3, // Make dy positive so the ball moves downward
};

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "yellow";
    ctx.fill();
    ctx.strokeStyle = "orange";
    ctx.stroke();
    ctx.closePath();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas before drawing
    drawBricks(); // Draw bricks first
    drawPaddle();
    drawBall();
    collisionDetection();
};

function moveBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;
};

function update() {
    movePaddle();
    moveBall();
    ballWallCollision();
};

function ballWallCollision() {
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.dx = -ball.dx;  // Reverse horizontal direction
    }
    if (ball.y + ball.radius > canvas.height) {
        ball.dy = -ball.dy;  // Reverse vertical direction if ball hits the bottom
    }
    // Paddle collision
    if (ball.y + ball.radius > paddle.y &&
        ball.y - ball.radius < paddle.y + paddle.height &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width) {
        ball.dy = -ball.dy;  // Reverse vertical direction on paddle hit
    }

    // If ball hits the top, reduce life
    if (ball.y - ball.radius < 0) {
        LIFE--;
        // console.log(LIFE);  // Just log the current life
        resetBall();
    }

    if (!LIFE) {
        // alert("GAME OVER");
        document.location.reload();
        // clearInterval(interval); // Needed for Chrome to end game
    }
    // console.log(ball.y - ball.radius < 0);

};

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = paddle.y + paddle.height + Ball_Radius + 5;  // Reset ball position
    ball.dx = 3 * (Math.random() * 2 - 1);  // Randomize x-direction speed
    ball.dy = 3;  // Reset y-direction speed
    // console.log(ball.dx);

}

function loop() {
    draw();
    update();
    requestAnimationFrame(loop);  // Keep the game running
}

loop();
