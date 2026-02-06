//your JS code here. If required.
const submitBtn = document.getElementById("submit");
const game = document.getElementById("game");
const form = document.getElementById("player-form");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "X";

submitBtn.addEventListener("click", () => {
  player1 = document.getElementById("player-1").value;
  player2 = document.getElementById("player-2").value;

  if (!player1 || !player2) {
    alert("Please enter both names");
    return;
  }

  form.style.display = "none";
  game.style.display = "block";

  currentPlayer = player1;
  message.innerText = `${currentPlayer}, you're up`;
});

cells.forEach(cell => {
  cell.addEventListener("click", () => {

    if (cell.innerText !== "") return;

    cell.innerText = currentSymbol;

    if (checkWin()) {
      message.innerText = `${currentPlayer} congratulations you won!`;
      return;
    }

    // Switch turn
    if (currentSymbol === "X") {
      currentSymbol = "O";
      currentPlayer = player2;
    } else {
      currentSymbol = "X";
      currentPlayer = player1;
    }

    message.innerText = `${currentPlayer}, you're up`;
  });
});
function checkWin() {
  const wins = [
    ["1","2","3"],
    ["4","5","6"],
    ["7","8","9"],
    ["1","4","7"],
    ["2","5","8"],
    ["3","6","9"],
    ["1","5","9"],
    ["3","5","7"]
  ];

  return wins.some(combo => {
    return combo.every(id => {
      return document.getElementById(id).innerText === currentSymbol;
    });
  });
}
