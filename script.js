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
    let winner = "";

    let playerOne;
    let playerTwo;

    let playerTurn = playerOne;

    const makeMove = (index) => {
        if (winner !== "") {
            return "The game has ended. Start a new game.";
        }

        const move = gameboard.markSpace(playerTurn.marker, index);
        if (move === true) {
            if (checkWinner(playerTurn.marker) === true) {
                winner = playerTurn;
                return `${winner.marker} wins. Congrats ${winner.name}!`;
            } else if (checkTie() === true) {
                winner = "Tie";
                return "It's a tie!";
            }
            
            if (playerTurn === playerOne) {
                playerTurn = playerTwo;
            } else {
                playerTurn = playerOne;
            }
            
            return `${playerTurn.name}'s turn`;
        } else {
            return "Space is unavailable, choose an empty space.";
        }
    }

    const checkWinner = (mark) => {
        const board = gameboard.getBoard();
        const winningCombos = [[board[0], board[1], board[2]],
                               [board[3], board[4], board[5]],
                               [board[6], board[7], board[8]],
                               [board[0], board[3], board[6]],
                               [board[1], board[4], board[7]],
                               [board[2], board[5], board[8]],
                               [board[0], board[4], board[8]],
                               [board[2], board[4], board[6]]];
        
        for (let i = 0; i < winningCombos.length; i++) {
            const combo = winningCombos[i];
            if (combo.every(marker => marker === mark)) {
                return true;
            }
        }
        
        return false;
    }

    const checkTie = () => {
        const board = gameboard.getBoard();

        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                return false;
            }
        }

        return true;
    }

    const newGame = (playerOneName, playerTwoName) => {
        winner = "";
        gameboard.resetBoard();
        playerOne = createPlayer(playerOneName, "X");
        playerTwo = createPlayer(playerTwoName, "O");
        playerTurn = playerOne;
    }

    return { makeMove, checkWinner, checkTie, newGame };
})();

const displayController = (() => {
    const playerOneInput = document.querySelector("#player-one");
    const playerTwoInput = document.querySelector("#player-two");
    const startButton = document.querySelector("#start");

    startButton.addEventListener("click", (event) => {
        event.preventDefault();
        gameController.newGame(playerOneInput.value, playerTwoInput.value);
    });

})();