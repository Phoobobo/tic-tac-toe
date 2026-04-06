/**
 * Tic-Tac-Toe — app.js
 * Two-player game on a single device. X always goes first.
 */

// ── Constants ────────────────────────────────────────────────────────────────

/** All index triples that constitute a winning line. */
const WIN_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // centre column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal ↘
  [2, 4, 6], // diagonal ↙
];

// ── DOM references ────────────────────────────────────────────────────────────

const cells      = Array.from(document.querySelectorAll('.cell'));
const statusEl   = document.getElementById('status');
const restartBtn = document.getElementById('restart');

// ── State ─────────────────────────────────────────────────────────────────────

let board;          // string[9] — '', 'X', or 'O' for each cell
let currentPlayer;  // 'X' | 'O'
let gameOver;       // boolean

// ── Initialisation ────────────────────────────────────────────────────────────

/** Reset all state and redraw the board. */
function initGame() {
  board         = Array(9).fill('');
  currentPlayer = 'X';
  gameOver      = false;

  cells.forEach((cell) => {
    cell.textContent   = '';
    cell.dataset.mark  = '';
    cell.disabled      = false;
    cell.classList.remove('win');
  });

  setStatus(`Player ${currentPlayer}'s turn`);
}

// ── Core game logic ───────────────────────────────────────────────────────────

/**
 * Handle a cell click (or keyboard activation).
 * @param {number} index - board index 0–8
 */
function handleCellClick(index) {
  if (gameOver || board[index] !== '') return;

  // Place the current player's mark.
  board[index] = currentPlayer;
  renderCell(index);

  // Check for a win or draw after each move.
  const winLine = getWinLine();

  if (winLine) {
    highlightWin(winLine);
    setStatus(`${currentPlayer} wins! 🎉`);
    gameOver = true;
    disableAllCells();
    return;
  }

  if (isDraw()) {
    setStatus("It's a draw! 🤝");
    gameOver = true;
    return;
  }

  // No result yet — switch player.
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  setStatus(`Player ${currentPlayer}'s turn`);
}

/**
 * Return the winning triple of indices, or null if no winner yet.
 * @returns {number[]|null}
 */
function getWinLine() {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

/**
 * Return true if every cell is filled and there is no winner.
 * @returns {boolean}
 */
function isDraw() {
  return board.every((cell) => cell !== '');
}

// ── Rendering helpers ─────────────────────────────────────────────────────────

/**
 * Display a player's mark in a cell and disable it.
 * @param {number} index
 */
function renderCell(index) {
  const cell = cells[index];
  cell.textContent  = board[index];
  cell.dataset.mark = board[index]; // drives CSS colour
  cell.disabled     = true;
  // Update aria label so screen readers announce the mark.
  cell.setAttribute('aria-label', `${cell.getAttribute('aria-label')}: ${board[index]}`);
}

/**
 * Add the win highlight class to the three winning cells.
 * @param {number[]} line
 */
function highlightWin(line) {
  line.forEach((i) => cells[i].classList.add('win'));
}

/** Disable every cell to prevent further moves. */
function disableAllCells() {
  cells.forEach((cell) => { cell.disabled = true; });
}

/**
 * Update the status paragraph text.
 * @param {string} message
 */
function setStatus(message) {
  statusEl.textContent = message;
}

// ── Event listeners ───────────────────────────────────────────────────────────

// Click handler for each cell.
cells.forEach((cell) => {
  cell.addEventListener('click', () => {
    handleCellClick(Number(cell.dataset.index));
  });
});

// Restart button resets everything.
restartBtn.addEventListener('click', initGame);

// ── Kick off ──────────────────────────────────────────────────────────────────

initGame();
