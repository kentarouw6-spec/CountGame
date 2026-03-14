let totalCount = 0;
const MAX_COUNT = 20;
const MAX_CLICK_COUNT = 3;
let clickCount = 0;
let currentPlayer = 1;

function countUp() {
    const countText = document.querySelector("#count");
    totalCount++;
    countText.textContent = totalCount;
    if (totalCount == MAX_COUNT) {
        countText.textContent = "player" + currentPlayer + "の負け！";
        endGame();
    }
}

function setupPlayerButton(id) {
    const countUpBtn = document.querySelector("#player" + id);
    countUpBtn.addEventListener("click", () => {
        if (currentPlayer !== id) return;

        if (clickCount < MAX_CLICK_COUNT) {
            clickCount++;
            countUp();
        } else {
            const playerText = document.querySelector("#player");
            playerText.textContent = "3回クリックしたので交代してください。";
        }
    });
}

function createChangeBtn() {
    const changeBtn = document.querySelector("#change");
    changeBtn.addEventListener("click", () => {
        if (clickCount > 0){
            changePlayer();
        }
    })
    return changeBtn;
}
function changePlayer() {
    if (currentPlayer == 1){
        currentPlayer = 2;
    } else {
        currentPlayer = 1;
    }
    clickCount = 0;
    const playerText = document.querySelector("#player");
    playerText.textContent = "player" + currentPlayer + "のターンです。";
}

function endGame() {
    const button = document.querySelectorAll("input");
    for (let i = 0; i < button.length; i++) {
        button[i].disabled = true;
    }
}

function init() {
    setupPlayerButton(1);
    setupPlayerButton(2);
    createChangeBtn();
}
init();