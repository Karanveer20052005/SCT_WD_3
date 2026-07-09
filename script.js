// =========================
// TIC TAC TOE PRO
// =========================

const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");
const drawScoreText = document.getElementById("drawScore");

const popup = document.getElementById("popup");
const winnerText = document.getElementById("winnerText");

const restartBtn = document.getElementById("restartBtn");
const newBtn = document.getElementById("newBtn");

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameActive = true;

let mode = "computer";

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winPatterns = [

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

// =========================
// MODE CHANGE
// =========================

document
.querySelectorAll("input[name='mode']")
.forEach(radio=>{

radio.addEventListener("change",()=>{

mode = radio.value;

newGame();

});

});

// =========================
// CELL CLICK
// =========================

cells.forEach(cell=>{

cell.addEventListener("click",handleClick);

});

function handleClick(){

const index = this.dataset.index;

if(
board[index]!=="" ||
!gameActive
)return;

board[index]=currentPlayer;

this.textContent=currentPlayer;

checkWinner();

}

// =========================
// BUTTONS
// =========================

restartBtn.onclick = restartGame;

newBtn.onclick = newGame;
// =========================
// CHECK WINNER
// =========================

function checkWinner() {

    let roundWon = false;

    for (let pattern of winPatterns) {

        const [a, b, c] = pattern;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            roundWon = true;

            gameActive = false;

            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");

            if (currentPlayer === "X") {

                xScore++;

                xScoreText.innerText = xScore;

            } else {

                oScore++;

                oScoreText.innerText = oScore;

            }

            winnerText.innerText =
            `🎉 Player ${currentPlayer} Wins!`;

            popup.style.display = "flex";

            return;

        }

    }

    if (!board.includes("")) {

        gameActive = false;

        drawScore++;

        drawScoreText.innerText = drawScore;

        winnerText.innerText = "🤝 Match Draw";

        popup.style.display = "flex";

        return;

    }

    currentPlayer =
    currentPlayer === "X"
    ? "O"
    : "X";

    statusText.innerText =
    `Player ${currentPlayer} Turn`;

    if (
        mode === "computer" &&
        currentPlayer === "O" &&
        gameActive
    ) {

        setTimeout(computerMove, 500);

    }

}

// =========================
// COMPUTER MOVE
// =========================

function computerMove() {

    let empty = [];

    board.forEach((value, index) => {

        if (value === "") {

            empty.push(index);

        }

    });

    if (empty.length === 0) return;

    const move =
    empty[Math.floor(Math.random() * empty.length)];

    board[move] = "O";

    cells[move].textContent = "O";

    currentPlayer = "O";

    checkWinner();

}
// =========================
// RESTART GAME
// =========================

function restartGame() {

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.innerText = "Player X Turn";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove("win");

    });

}

// =========================
// NEW MATCH
// =========================

function newGame() {

    restartGame();

    xScore = 0;
    oScore = 0;
    drawScore = 0;

    xScoreText.innerText = "0";
    oScoreText.innerText = "0";
    drawScoreText.innerText = "0";

}

// =========================
// CLOSE POPUP
// =========================

function closePopup(){

    popup.style.display = "none";

    restartGame();

}