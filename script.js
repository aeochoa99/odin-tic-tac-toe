const gameboard = (() => {
    let board = ["", "", "",
                     "", "", "",
                     "", "", ""];

    const getBoard = () => {
        return board;
    }
    
    return { getBoard };
})();