const grid = document.getElementById("sudoku-grid");
const message = document.getElementById("message");
const timerDisplay = document.getElementById("timer");

let timer;
let seconds = 0;

const puzzle = [
  [5,3,null,null,7,null,null,null,null],
  [6,null,null,1,9,5,null,null,null],
  [null,9,8,null,null,null,null,6,null],
  [8,null,null,null,6,null,null,null,3],
  [4,null,null,8,null,3,null,null,1],
  [7,null,null,null,2,null,null,null,6],
  [null,6,null,null,null,null,2,8,null],
  [null,null,null,4,1,9,null,null,5],
  [null,null,null,null,8,null,null,7,9]
];

// ---------------- TIMER ----------------
function startTimer() {
  clearInterval(timer);
  seconds = 0;
  timer = setInterval(() => {
    seconds++;
    const min = String(Math.floor(seconds / 60)).padStart(2, '0');
    const sec = String(seconds % 60).padStart(2, '0');
    timerDisplay.textContent = `⏱️ Time: ${min}:${sec}`;
  }, 1000);
}

// ---------------- GRID ----------------
function createGrid() {
  grid.innerHTML = "";
  puzzle.flat().forEach((value, index) => {
    const input = document.createElement("input");
    input.type = "number";
    input.min = 1;
    input.max = 9;

    if (value !== null) {
      input.value = value;
      input.disabled = true;
    }

    input.addEventListener("input", () => {
      // Allow only digits 1-9
      input.value = input.value.replace(/[^1-9]/g, '');

      const board = getBoard();
      const inputs = document.querySelectorAll("input");
      const idx = Array.from(inputs).indexOf(input);
      const row = Math.floor(idx / 9);
      const col = idx % 9;
      const val = input.value ? Number(input.value) : null;

      clearWarning();

      if (val !== null && !isMoveValid(board, row, col, val)) {
        showWarning(`❌ Duplicate number '${val}' in row, column, or box!`);
        input.classList.add('invalid');
      } else {
        input.classList.remove('invalid');
      }
    });

    grid.appendChild(input);
  });
}

// ---------------- VALIDATION ----------------
function getBoard() {
  const inputs = document.querySelectorAll("input");
  const board = [];

  for (let i = 0; i < 9; i++) {
    board.push([]);
    for (let j = 0; j < 9; j++) {
      const val = inputs[i * 9 + j].value;
      board[i][j] = val ? Number(val) : null;
    }
  }
  return board;
}

function isValid(board) {
  for (let i = 0; i < 9; i++) {
    let row = new Set();
    let col = new Set();

    for (let j = 0; j < 9; j++) {
      if (board[i][j]) {
        if (row.has(board[i][j])) return false;
        row.add(board[i][j]);
      }
      if (board[j][i]) {
        if (col.has(board[j][i])) return false;
        col.add(board[j][i]);
      }
    }
  }

  for (let r = 0; r < 9; r += 3) {
    for (let c = 0; c < 9; c += 3) {
      let box = new Set();
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          let val = board[r + i][c + j];
          if (val) {
            if (box.has(val)) return false;
            box.add(val);
          }
        }
      }
    }
  }
  return true;
}

// Checks if placing val at (row, col) breaks Sudoku rules
function isMoveValid(board, row, col, val) {
  // Check row
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row][c] === val) return false;
  }
  // Check column
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r][col] === val) return false;
  }
  // Check 3x3 box
  const boxRowStart = Math.floor(row / 3) * 3;
  const boxColStart = Math.floor(col / 3) * 3;
  for (let r = boxRowStart; r < boxRowStart + 3; r++) {
    for (let c = boxColStart; c < boxColStart + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === val) return false;
    }
  }
  return true;
}

// Show warning message in red
function showWarning(text) {
  message.textContent = text;
  message.style.color = '#ef4444'; // red
}

// Clear warning message
function clearWarning() {
  message.textContent = '';
}

// ---------------- BUTTON ACTIONS ----------------
function checkSolution() {
  const board = getBoard();

  if (!isValid(board)) {
    message.textContent = "❌ Invalid solution! Duplicates found.";
    message.style.color = "#ef4444";
    return;
  }

  if (board.flat().includes(null)) {
    message.textContent = "⚠️ Please complete all cells.";
    message.style.color = "#facc15";
    return;
  }

  clearInterval(timer);
  message.textContent = "🎉 Congratulations! You solved the Sudoku!";
  message.style.color = "#22c55e";
}

function newGame() {
  message.textContent = "";
  createGrid();
  startTimer();
}

// ---------------- INIT ----------------
newGame();
