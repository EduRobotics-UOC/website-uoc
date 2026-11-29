const canvas = document.getElementById("game-board");
const ctx = canvas.getContext("2d");

const CELL_SIZE = 10;
let cols, rows, grid;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    cols = Math.floor(canvas.width / CELL_SIZE);
    rows = Math.floor(canvas.height / CELL_SIZE);
    grid = Array.from({ length: cols }, () => new Array(rows).fill(0));

    console.log(canvas.width, canvas.height, cols, rows);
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
    const newGrid = Array.from({ length: cols }, () => new Array(rows).fill(0));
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
    ctx.fillStyle = "#00ff66";
    for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
            if (grid[x][y]) {
                ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
            }
        }
    }
}

// Το κλικ βάζει ένα R-pentomino που εξελίσσεται για πολλές γενιές
const SHAPE = [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]];

canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    const cx = Math.floor((event.clientX - rect.left) / CELL_SIZE);
    const cy = Math.floor((event.clientY - rect.top) / CELL_SIZE);

    for (const [dx, dy] of SHAPE) {
        const x = (cx + dx - 1 + cols) % cols;
        const y = (cy + dy - 1 + rows) % rows;
        grid[x][y] = 1;
    }
    draw();
});

resizeCanvas();
draw();

setInterval(() => {
    nextGeneration();
    draw();
}, 150);