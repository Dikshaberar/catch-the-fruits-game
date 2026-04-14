const canvas = document.getElementById('game-board');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const startButton = document.getElementById('start-btn');
const resetButton = document.getElementById('reset-btn');

// Game settings
const gridSize = 20;
const tileCount = canvas.width / gridSize;
let score = 0;
let gameRunning = false;
let gameLoop;

// Snake initialization
let snake = [
    { x: 10, y: 10 }
];
let dx = gridSize;
let dy = 0;

// Food initialization
let food = {
    x: Math.floor(Math.random() * tileCount) * gridSize,
    y: Math.floor(Math.random() * tileCount) * gridSize
};

// Draw game elements
function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw snake
    snake.forEach(segment => {
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
        
        ctx.strokeStyle = '#2ecc71';
        ctx.strokeRect(segment.x, segment.y, gridSize, gridSize);
    });
    
    // Draw food
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(food.x + gridSize/2, food.y + gridSize/2, gridSize/2, 0, Math.PI * 2);
    ctx.fill();
}

// Update game state
function update() {
    // Move snake
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(head);
    
    // Check food collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }
    
    // Check collisions
    if (
        head.x < 0 || 
        head.y < 0 || 
        head.x >= canvas.width || 
        head.y >= canvas.height ||
        checkSelfCollision()
    ) {
        gameOver();
        return;
    }
    
    draw();
}

// Generate new food position
function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount) * gridSize,
        y: Math.floor(Math.random() * tileCount) * gridSize
    };
    
    // Ensure food doesn't appear on snake
    snake.forEach(segment => {
        if (segment.x === food.x && segment.y === food.y) {
            generateFood();
        }
    });
}

// Check if snake collides with itself
function checkSelfCollision() {
    return snake.slice(1).some(segment => 
        segment.x === snake[0].x && segment.y === snake[0].y
    );
}

// Handle keyboard input
document.addEventListener('keydown', e => {
    if (!gameRunning) return;
    
    switch(e.key) {
        case 'ArrowUp':
            if (dy === 0) {
                dx = 0;
                dy = -gridSize;
            }
            break;
        case 'ArrowDown':
            if (dy === 0) {
                dx = 0;
                dy = gridSize;
            }
            break;
        case 'ArrowLeft':
            if (dx === 0) {
                dx = -gridSize;
                dy = 0;
            }
            break;
        case 'ArrowRight':
            if (dx === 0) {
                dx = gridSize;
                dy = 0;
            }
            break;
    }
});

// Game controls
startButton.addEventListener('click', () => {
    if (!gameRunning) {
        gameRunning = true;
        gameLoop = setInterval(update, 150);
        startButton.textContent = 'Pause';
    } else {
        gameRunning = false;
        clearInterval(gameLoop);
        startButton.textContent = 'Resume';
    }
});

resetButton.addEventListener('click', () => {
    clearInterval(gameLoop);
    snake = [{ x: 10, y: 10 }];
    dx = gridSize;
    dy = 0;
    score = 0;
    scoreElement.textContent = score;
    generateFood();
    gameRunning = false;
    startButton.textContent = 'Start Game';
    draw();
});

function gameOver() {
    clearInterval(gameLoop);
    gameRunning = false;
    startButton.textContent = 'Start Game';
    alert(`Game Over! Your score: ${score}`);
}

// Initial draw
draw();
