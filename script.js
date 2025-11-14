const player = (name, mark) => {
    return ({name, mark})
}
const checkWinner = (board, mark) => {
    const winPattern = [
        [0,1,2], [3,4,5], [6,7,8], [0,4,8],
        [0,3,6], [1,4,7], [2,5,8], [2,4,6]
    ]
    return winPattern.some(pattern => 
        pattern.every(index => board[index] === mark)
    )
}
const isTie = (board) => {
    return board.every(cell => cell !== "")
}

//gameboard condition
const gameBoard = (()=> {
    let board = Array(9).fill("");
    let getBoard = () => board;
    let setMark = (index, mark) => {
        if(board[index] === ""){
            board[index] = mark;
            return true;
        }
        return false;
    }
    let resetGameboard = () => board.fill("");
    return {getBoard, setMark, resetGameboard}
})()

//gameControl 
const gameControl = (()=> {
    let players = [];
    let gameOver = false;
    let currentplayerIndex = 0;

    const getCurrentplayer = () => players[currentplayerIndex];

    const startGame = (name1 = "Player 1", name2 = "Player 2") => {
      players = [player(name1, "X"), player(name2, "O")];
      currentplayerIndex = 0;
      gameOver = false;
      gameBoard.resetGameboard();
      displayControl.showBoard();
      displayControl.setMessage(`${players[currentplayerIndex].name}'s turn`)
    }

    const playGame = (index) => {
     if(gameOver) return;
     const markCell = gameBoard.setMark(index, getCurrentplayer().mark); //mark the cell
     if(!markCell) return;
     displayControl.showBoard();
     
    //gamestart--> checks winner--> checks tie--> makes moves and game continue
     if(checkWinner(gameBoard.getBoard(), getCurrentplayer().mark)){
        displayControl.setMessage(`${getCurrentplayer().name} wins a Match!`);
        //console.log(getCurrentplayer().name);
        gameOver = true;
        displayControl.restartGame();
        return;
     }

     if(isTie(gameBoard.getBoard())){
        displayControl.setMessage(`Match is tie! Please Restart the Game!!`);
        gameOver = true;
        displayControl.restartGame();
        return;
     }

     currentplayerIndex = 1 - currentplayerIndex;
     displayControl.setMessage(`${getCurrentplayer().name}'s Turn`);
    }
    return{startGame, playGame};
})();

//displayControl
const displayControl = (() => {
    const startButton = document.getElementById("start-btn");
    const gameboardDiv = document.getElementById("gameboard");
    const messageContent = document.getElementById("message");
    const restartButton = document.getElementById("restart-btn");

    const showBoard = () => {
        const board = gameBoard.getBoard();
        gameboardDiv.innerHTML = "";

        board.forEach((cell, index) => {
           const cellDiv = document.createElement("div");
           cellDiv.classList.add("cell");
           cellDiv.textContent = cell;
           cellDiv.addEventListener("click", () => {
            gameControl.playGame(index);
           })
           gameboardDiv.append(cellDiv);
        })    
    }

    const setMessage = (message) => {
        messageContent.textContent = message;
    }

    const restartGame = () => {
        restartButton.classList.remove("hidden");
    }

    const startRestartButton = () => {
        const name1 = document.getElementById("player1").value || "Player-1";
        const name2 = document.getElementById("player2").value || "Player-2";
        restartButton.classList.add("hidden");
        gameControl.startGame(name1, name2);
    }

    startButton.addEventListener("click", startRestartButton);
    restartButton.addEventListener("click", startRestartButton);

    return {showBoard, setMessage, restartGame}
})()