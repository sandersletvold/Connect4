// There is a move to win the game
function canWin(PLAYER) {
    // Checks for X, X, X, 0 and 0, X, X, X horizontal
    function rowConnected() {
        for (let row = 5; row >= 0; row--) {
            for (let column = 0; column < 5; column++) {
                // 3 in a row is found
                if (BOARD[row][column] === PLAYER && BOARD[row][column+1] === PLAYER && BOARD[row][column+2] === PLAYER) {
                    if (row < 5) {
                        if (BOARD[row][column+3] === 0 && BOARD[row+1][column+3] !== 0) {
                            drop(column+3);
                            return true;
                        }
                        else if (BOARD[row][column-1] === 0 && BOARD[row+1][column-1] !== 0){
                            drop(column-1);
                            return true;
                        }
                    } else {
                        if (BOARD[row][column+3] === 0){
                            drop(column+3);
                            return true;
                        }
                        else if (BOARD[row][column-1] === 0) {
                            drop(column-1);
                            return true;
                        }
                    }
                }
            }
        }
    }

    // Checks for X, 0, X, X and X, X, 0, X horizontal
    function rowSeparated() {
        for (let row = 5; row >= 0; row--) {
            for (let column = 0; column < 5; column++) {
                if (BOARD[row][column] === PLAYER && BOARD[row][column+1] === 0 && BOARD[row][column+2] === PLAYER && BOARD[row][column+3] === PLAYER) {
                    if (row < 5) {
                        if (BOARD[row+1][column+1] !== 0) {
                            drop(column+1);
                            return true;
                        }
                    } else {
                        drop(column+1);
                        return true;
                    }
                } else if (BOARD[row][column] === PLAYER && BOARD[row][column+1] === PLAYER && BOARD[row][column+2] === 0 && BOARD[row][column+3] === PLAYER) {
                    if (row < 5) {
                        if (BOARD[row+1][column+2] !== 0) {
                            drop(column+2);
                            return true;
                        }
                    } else {
                        drop(column+2);
                        return true;
                    }
                }
            }
        }
    }

    // Checks for X, X, X, 0 diagonal
    function columnConnected() {
        for (let column = 0; column < 7; column++) {
            for (let row = 5; row > 2; row--) {
                if (BOARD[row][column] === PLAYER && BOARD[row-1][column] === PLAYER && BOARD[row-2][column] === PLAYER && BOARD[row-3][column] === 0) {
                    drop(column);
                    return true;
                }
            }
        }
    }

    function rightDiagonalConnected() {
        //       0
        //     X
        //   X
        // X
        // ELLER
        //       X
        //     X
        //   X
        // 0
    }
    function rightDiagonalSeparated() {
        //       X
        //     X
        //   0
        // X
        // ELLER
        //       X
        //     0
        //   X
        // X
    }
    function leftDiagonalConnected() {
        // 0
        //   X
        //     X
        //       X
        // ELLER
        // X
        //   X
        //     X
        //       0
    }
    function leftDiagonalSeparated() {
        // X
        //   0
        //     X
        //       X
        // ELLER
        // X
        //   X
        //     0
        //       X
    }

    // Returns true for the main function if any of the methods returns true
    return rowConnected() || rowSeparated() || columnConnected() || rightDiagonalConnected() || rightDiagonalSeparated() || leftDiagonalConnected() || leftDiagonalSeparated();
}