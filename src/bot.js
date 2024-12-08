function makeMove() {
    if (canWin());
    else if (stopOpponent());
    else randomMove();
}

// Category 1 - The bot can win
function canWin() {
    if (rowConnected() || rowSeparated() || columnConnected() || rightDiagonalConnected() || rightDiagonalSeparated() || leftDiagonalConnected() || leftDiagonalSeparated()) {
        return true;
    }

    function rowConnected() {
        for (let i = 5; i >= 0; i--) {
            for (let j = 0; j < 5; j++) {
                if (BOARD[i][j] === CURRENT_PLAYER && BOARD[i][j+1] === CURRENT_PLAYER && BOARD[i][j+2] === CURRENT_PLAYER) {
                    if (i < 5) {
                        if (BOARD[i][j+3] === 0 && BOARD[i+1][j+3] !== 0) {
                            drop(j+3);
                            return true;
                        } else if (BOARD[i][j-1] === 0 && BOARD[i+1][j-1] !== 0) {
                            drop(j-1);
                            return true;
                        }
                    } else {
                        if (BOARD[i][j+3] === 0) {
                            drop(j+3);
                            return true;
                        } else if (BOARD[i][j-1] === 0) {
                            drop(j-1);
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }
    function rowSeparated() {
        // X,0,X,X
        // ELLER
        // X,X,0,X
    }
    function columnConnected() {
        // 0
        // X
        // X
        // X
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
}

// Category 2 - The bot can stop the opponent
function stopOpponent() {

}

// Category 3 - Random move
function randomMove() {
    // Random number from 1 to 100
    let r = Math.floor(Math.random() * 100) + 1;

    // Index
    let i = -1;

    if (r <= 50) {
        i = 3; // 50%
    } else if (r <= 65) {
        i = 2; // 15%
    } else if (r <= 80) {
        i = 4; // 15%
    } else if (r <= 88) {
        i = 1; // 8%
    } else if (r <= 96) {
        i = 5; // 8%
    } else if (r <= 98) {
        i = 0; // 2%
    } else {
        i = 6; // 2%
    }

    // Finds available space in the chosen column
    for (let j = 5; j >= 0; j--) {
        if (BOARD[j][i] === 0 && preventBlunder(i)) {
            drop(i);
            return true;
        }
    }

    // Runs again if there was no space in the chosen column
    return randomMove();
}

// Safety check - Don't make the opponent win on next move
function preventBlunder(column) {
    return true;
}