const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

const gridSize = 20; // Size of each grid cell
const tileCount = canvas.width / gridSize; // Number of tiles per row/column

let snake = [{ x: 10, y: 10 }]; // Snake starts at center
let food = { x: 15, y: 15 }; // Initial food position
let dx = 0, dy = 0; // Direction (initially stationary)
let score = 0;
let gameRunning = true;

// Draw the game elements
function drawGame() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    ctx.fillStyle = '#0f0';
    for (let segment of snake) {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    }

    // Draw food
    ctx.fillStyle = '#f00';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

// Move the snake
function moveSnake() {
    if (!gameRunning) return;

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Check wall collision
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameRunning = false;
        return;
    }

    // Check self-collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameRunning = false;
            return;
        }
    }

    snake.unshift(head); // Add new head

    // Check if food eaten
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        food = { x: Math.floor(Math.random() * tileCount), y: Math.floor(Math.random() * tileCount) };
    } else {
        snake.pop(); // Remove tail if no food eaten
    }
}

// Handle keyboard input
function changeDirection(event) {
    if (!gameRunning) {
        if (event.code === 'Space') {
            resetGame();
        }
        return;
    }

    const LEFT_KEY = 37, UP_KEY = 38, RIGHT_KEY = 39, DOWN_KEY = 40;
    const keyPressed = event.keyCode;
    const goingUp = dy === -1, goingDown = dy === 1, goingRight = dx === 1, goingLeft = dx === -1;

    if (keyPressed === LEFT_KEY && !goingRight) { dx = -1; dy = 0; }
    if (keyPressed === UP_KEY && !goingDown) { dx = 0; dy = -1; }
    if (keyPressed === RIGHT_KEY && !goingLeft) { dx = 1; dy = 0; }
    if (keyPressed === DOWN_KEY && !goingUp) { dx = 0; dy = 1; }
}

// Reset the game
function resetGame() {
    snake = [{ x: 10, y: 10 }];
    food = { x: 15, y: 15 };
    dx = 0; dy = 0;
    score = 0;
    scoreElement.textContent = score;
    gameRunning = true;
}

// Game loop
function gameLoop() {
    moveSnake();
    drawGame();
    if (gameRunning) {
        setTimeout(gameLoop, 100); // Speed: 100ms per frame
    } else {
        ctx.fillStyle = '#fff';
        ctx.font = '30px Arial';
        ctx.fillText('Game Over!', canvas.width / 2 - 80, canvas.height / 2);
    }
}

// Event listeners
document.addEventListener('keydown', changeDirection);

// Start the game
gameLoop();