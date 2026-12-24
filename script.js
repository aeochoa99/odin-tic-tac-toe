const gameboard = (() => {
    let board =     ["", "", "",
                     "", "", "",
                     "", "", ""];

    const markSpace = (mark, index) => {
        if (board[index] === "") {
            board[index] = mark;
            return true;
        } else {
            return false;
        }
    }

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    }

    const getBoard = () => {
        return board;
    }
    
    return { getBoard, markSpace, resetBoard };
})();

function createPlayer(name, marker) {
    return { name, marker };
}

const gameController = (() => {
    const playerOne = createPlayer("John", "X");
    const playerTwo = createPlayer("Jane", "O");

    let playerTurn = playerOne;

    const makeMove = (index) => {
        const move = gameboard.markSpace(playerTurn.marker, index);
        if (move === true) {
            if (playerTurn === playerOne) {
                playerTurn = playerTwo;
            } else {
                playerTurn = playerOne;
            }
        }
    }

    return { makeMove }
})();