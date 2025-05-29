const board = document.getElementById("board");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];

function handleClick(e) {
    const index = e.target.dataset.index;
  
    if (gameBoard[index] !== "" || !gameActive) return;
  
    gameBoard[index] = currentPlayer;
    e.target.textContent = currentPlayer;
  
    if (checkWinner()) {
      gameActive = false;
      return;
    }
  
    if (!gameBoard.includes("")) {
      showWinMessage("It's a Draw!");
      gameActive = false;
      return;
    }
  
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s turn`;
  }
  

function checkWinner() {
    return winningCombos.some(combo => {
      if (combo.every(index => gameBoard[index] === currentPlayer)) {
        showWinMessage(`🎊${currentPlayer} Wins!`);
        return true;
      }
      return false;
    });
  }
  
  function showWinMessage(message) {
    document.body.innerHTML = `
      <div class="winning-screen">
        <div class="winning-message">${message}</div>
        <button class="play-again-btn" onclick="location.reload()">Play Again</button>
      </div>
    `;
  }
  
  

function restartGame() {
  gameBoard = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `${currentPlayer}'s turn`;

  document.querySelectorAll(".cell").forEach(cell => {
    cell.textContent = "";
  });
}

document.querySelectorAll(".cell").forEach(cell => {
  cell.addEventListener("click", handleClick);
});

statusText.textContent = `${currentPlayer}'s turn`;
