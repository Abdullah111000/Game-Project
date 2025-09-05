
let gameMusic = new Audio('music.mp3');
let turnSound = new Audio('ting.mp3');
let gameOverSound = new Audio('gameover.mp3');
let turn = "X";

const changeTurn = () => {
    if (turn === "X") {
        turn = "O";
    } else {
        turn = "X";
    }
}

const checkWin = () => {
    let boxTexts = document.getElementsByClassName("boxText");
    let win = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]
    win.forEach(e => {
        if (boxTexts[e[0]].innerText === boxTexts[e[1]].innerText && boxTexts[e[1]].innerText === boxTexts[e[2]].innerText && boxTexts[e[0]].innerText !== "") {
            document.getElementsByClassName("infoText")[0].innerText = boxTexts[e[0]].innerText + " Won";
            gameOverSound.play();
            gameMusic.pause();
            let imgBox = document.querySelector(".imgBox").getElementsByTagName("img")[0];
            imgBox.style.width = "200px";
        }
    })


}

let boxes = document.getElementsByClassName("box");
boxes = Array.from(boxes);
boxes.forEach(element => {
    let boxText = element.querySelector('.boxText');
    element.addEventListener("click", () => {
        if (boxText.innerText === "") {
            boxText.innerText = turn;
            changeTurn();
            turnSound.play();
            gameMusic.play();
            document.getElementsByClassName("infoText")[0].innerText = "Turn for " + turn;
            checkWin();
        }
    });
});

let resetButton = document.getElementById("reset");
resetButton.addEventListener("click", () => {
    let boxTexts = document.getElementsByClassName("boxText");
    Array.from(boxTexts).forEach(element => {
        element.innerText = "";
        let imgBox = document.querySelector(".imgBox").getElementsByTagName("img")[0];
        imgBox.style.width = "0px";
        gameMusic.pause();
    });
    document.getElementsByClassName("infoText")[0].innerText = "Turn for " + turn;
});