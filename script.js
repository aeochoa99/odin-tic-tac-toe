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

    const getBoard = () => {
        return board;
    }
    
    return { getBoard, markSpace };
})();