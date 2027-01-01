const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");
const startStopBtn = document.getElementById("start-stop-btn");
const resetBtn = document.getElementById("reset-btn");

const CELL_SIZE = 10;
const SPEED = 150;
let cols, rows, grid;
let running = false;
let timerId = null;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    cols = Math.floor(canvas.width / CELL_SIZE);
    rows = Math.floor(canvas.height / CELL_SIZE);
    grid = Array.from({ length: cols }, () => new Array(rows).fill(0));

    console.log(canvas.width, canvas.height, cols, rows);
}

function emptyGrid() {
    return Array.from({ length: cols }, () => new Array(rows).fill(0));
}

function isGridEmpty() {
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            if (grid[x][y]) return false;
        }
    }
    return true;
}

function countNeighbors(x, y) {
    let count = 0;
    for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
            if (dx === 0 && dy === 0) continue;
            count += grid[(x + dx + cols) % cols][(y + dy + rows) % rows];
        }
    }
    return count;
}

function nextGeneration() {
    const newGrid = emptyGrid();
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            const n = countNeighbors(x, y);
            if (grid[x][y] && (n === 2 || n === 3)) newGrid[x][y] = 1;
            else if (!grid[x][y] && n === 3) newGrid[x][y] = 1;
        }
    }
    grid = newGrid;
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            if (grid[x][y]) {
                ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
            }
        }
    }
}

function startSimulation() {
    if (timerId !== null) return;
    timerId = setInterval(() => {
        nextGeneration();
        draw();
        running = true;
    }, SPEED);
}

function stopSimulation() {
    clearInterval(timerId);
    timerId = null;
    running = false;
}

function updateStartStopButton(state = running) {
    startStopBtn.textContent = state ? "Stop" : "Start";
}

startStopBtn.addEventListener("click", () => {
running = !running;
    if (running) startSimulation();
    else stopSimulation();
    updateStartStopButton();
});
    
resetBtn.addEventListener("click", () => {
    resetCanvas();
});
function resetCanvas() {
    running = false;
    stopSimulation();
    grid = emptyGrid();
    draw();
    updateStartStopButton();
}

// Κλικ σε κύτταρο: αν είναι ζωντανό σβήνει, αν είναι νεκρό ανάβει.
canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    const cx = Math.floor((event.clientX - rect.left) / CELL_SIZE);
    const cy = Math.floor((event.clientY - rect.top) / CELL_SIZE);

    if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) {
        grid[cx][cy] = grid[cx][cy] ? 0 : 1;
        draw();
    }
});

resizeCanvas();
draw();
updateStartStopButton();

window.addEventListener('keydown', (event) => {
  // Check for the Spacebar using event.code (recommended) or event.key
  if (event.code === 'KeyR') {
    resetCanvas();
  }
  if (event.code === 'Space') {
    // Optional: Prevent the default browser behavior (scrolling down the page)
    event.preventDefault(); 
    if (running) {
        stopSimulation();
        updateStartStopButton(false);
    }else{
        startSimulation();
        updateStartStopButton(true);
    }
  }
});
