let cells = document.querySelectorAll(".cell");
let currentPlayer = "X";
let gameOver = false;

const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (cell.textContent === "" && !gameOver) {
      cell.textContent = currentPlayer;

      if (checkWinner()) {
        gameOver = true;
        setTimeout(() => {
          alert(currentPlayer + " Wins 🎉");
        }, 100);
        return;
      }

      if (checkDraw()) {
        gameOver = true;
        setTimeout(() => {
          alert("It's a Draw 😅");
        }, 100);
        return;
      }

      currentPlayer = currentPlayer === "X" ? "O" : "X";
    }
  });
});

function checkWinner() {
  for (let combo of winningCombinations) {
    let [a, b, c] = combo;

    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      return true;
    }
  }
  return false;
}

function checkDraw() {
  return [...cells].every(cell => cell.textContent !== "");
}

function resetGame() {
  cells.forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameOver = false;
}