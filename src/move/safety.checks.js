function OXXXO(PLAYER) {
    function OXXXOHorizontalConnected() {
        for (let row = 5; row >= 0; row--) {
            if (row < 5) {
                // O, X, X, O, O, -, -
                // !, -, -, !, !, -, -
                if (BOARD[row][0] === 0 && BOARD[row][1] === PLAYER && BOARD[row][2] === PLAYER && BOARD[row][3] === 0 && BOARD[row][4] === 0) {
                    if (BOARD[row+1][0] !== 0 && BOARD[row+1][3] !== 0 && BOARD[row+1][4] !== 0) {
                        drop(3);
                        return true;
                    }
                }
                // O, O, X, X, O, -, -
                // !, !, -, -, !, -, -
                else if (BOARD[row][0] === 0 && BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === PLAYER && BOARD[row][4] === 0) {
                    if (BOARD[row+1][0] !== 0 && BOARD[row+1][1] !== 0 && BOARD[row+1][4] !== 0) {
                        drop(1);
                        return true;
                    }
                }
                // -, -, O, X, X, O, O
                // -, -, !, -, -, !, !
                else if (BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === PLAYER && BOARD[row][5] === 0 && BOARD[row][6] === 0) {
                    if (BOARD[row+1][2] !== 0 && BOARD[row+1][5] !== 0 && BOARD[row+1][6] !== 0) {
                        drop(5);
                        return true;
                    }
                }
                // -, -, O, O, X, X, O
                // -, -, !, !, -, -, !
                else if (BOARD[row][2] === 0 && BOARD[row][3] === 0 && BOARD[row][4] === PLAYER && BOARD[row][5] === PLAYER && BOARD[row][6] === 0) {
                    if (BOARD[row+1][2] !== 0 && BOARD[row+1][3] !== 0 && BOARD[row+1][6] !== 0) {
                        drop(3);
                        return true;
                    }
                }
            } else {
                // O, X, X, O, O, -, -
                if (BOARD[row][0] === 0 && BOARD[row][1] === PLAYER && BOARD[row][2] === PLAYER && BOARD[row][3] === 0 && BOARD[row][4] === 0) {
                    drop(3);
                    return true;
                }
                // O, O, X, X, O, -, -
                else if (BOARD[row][0] === 0 && BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === PLAYER && BOARD[row][4] === 0) {
                    drop(1);
                    return true;
                }
                // -, -, O, X, X, O, O
                else if (BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === PLAYER && BOARD[row][5] === 0 && BOARD[row][6] === 0) {
                    drop(5);
                    return true;
                }
                // -, -, O, O, X, X, O
                else if (BOARD[row][2] === 0 && BOARD[row][3] === 0 && BOARD[row][4] === PLAYER && BOARD[row][5] === PLAYER && BOARD[row][6] === 0) {
                    drop(3);
                    return true;
                }
            }
        }
        return false;
    }

    function OXXXOHorizontalSeparated() {
        // 0, X, 0, X, 0, -, -
        // -, 0, X, 0, X, 0, -
        // -, -, 0, X, 0, X, 0

        // 0, X, 0, X, 0, -, -
        // !, -, !, -, !, -, -

        // -, 0, X, 0, X, 0, -
        // -, !, -, !, -, !, -

        // -, -, 0, X, 0, X, 0
        // -, -, !, -, !, -, !
    }

    function OXXXORightDiagonalConnected() {
        //         0
        //       0 !
        //     X !
        //   X
        // 0
        // !

        //         0
        //       0 !
        //     X !
        //   X
        // 0
    }

    function OXXXORightDiagonalSeparated() {
        //         0
        //       X !
        //     0
        //   X !
        // 0
        // !

        //         0
        //       X !
        //     0
        //   X !
        // 0
    }

    function OXXXOLeftDiagonalConnected() {
        // 0
        // ! 0
        //   ! X
        //       X
        //         0
        //         !

        // 0
        // ! 0
        //   ! X
        //       X
        //         0
    }

    function OXXXOLeftDiagonalSeparated() {
        // 0
        // ! X
        //     0
        //     ! X
        //         0
        //         !

        // 0
        // ! X
        //     0
        //     ! X
        //         0
    }

    return OXXXOHorizontalConnected() || OXXXOHorizontalSeparated() || OXXXORightDiagonalConnected() || OXXXORightDiagonalSeparated() || OXXXOLeftDiagonalConnected() || OXXXOLeftDiagonalSeparated();
}