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
                // -, O, X, X, O, O, -
                // -, !, -, -, !, !, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === PLAYER && BOARD[row][4] === 0 && BOARD[row][5] === 0) {
                    if (BOARD[row+1][1] !== 0 && BOARD[row+1][4] !== 0 && BOARD[row+1][5] !== 0) {
                        drop(4);
                        return true;
                    }
                }
                // -, O, O, X, X, O, -
                // -, !, !, -, -, !, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === PLAYER && BOARD[row][5] === 0) {
                    if (BOARD[row+1][1] !== 0 && BOARD[row+1][2] !== 0 && BOARD[row+1][5] !== 0) {
                        drop(2);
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
                // -, O, X, X, O, O, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === PLAYER && BOARD[row][4] === 0 && BOARD[row][5] === 0) {
                    drop(4);
                    return true;
                }
                // -, O, O, X, X, O, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === PLAYER && BOARD[row][5] === 0) {
                    drop(2);
                    return true;
                }
            }
        }
        return false;
    }

    function OXXXOHorizontalSeparated() {
        for (let row = 5; row >= 0; row--) {
            if (row < 5) {
                // 0, X, 0, X, 0, -, -
                // !, -, !, -, !, -, -
                if (BOARD[row][0] === 0 && BOARD[row][1] === PLAYER && BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === 0) {
                    if (BOARD[row+1][0] !== 0 && BOARD[row+1][2] !== 0 && BOARD[row+1][4] !== 0) {
                        drop(2);
                        return true;
                    }
                }
                // -, 0, X, 0, X, 0, -
                // -, !, -, !, -, !, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === 0 && BOARD[row][4] === PLAYER && BOARD[row][5] === 0) {
                    if (BOARD[row+1][1] !== 0 && BOARD[row+1][3] !== 0 && BOARD[row+1][5] !== 0) {
                        drop(3);
                        return true;
                    }
                }
                // -, -, 0, X, 0, X, 0
                // -, -, !, -, !, -, !
                else if (BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === 0 && BOARD[row][5] === PLAYER && BOARD[row][6] === 0) {
                    if (BOARD[row+1][2] !== 0 && BOARD[row+1][4] !== 0 && BOARD[row+1][6] !== 0) {
                        drop(4);
                        return true;
                    }
                }
            } else {
                // 0, X, 0, X, 0, -, -
                if (BOARD[row][0] === 0 && BOARD[row][1] === PLAYER && BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === 0) {
                    drop(2);
                    return true;
                }
                // -, 0, X, 0, X, 0, -
                else if (BOARD[row][1] === 0 && BOARD[row][2] === PLAYER && BOARD[row][3] === 0 && BOARD[row][4] === PLAYER && BOARD[row][5] === 0) {
                    drop(3);
                    return true;
                }
                // -, -, 0, X, 0, X, 0
                else if (BOARD[row][2] === 0 && BOARD[row][3] === PLAYER && BOARD[row][4] === 0 && BOARD[row][5] === PLAYER && BOARD[row][6] === 0) {
                    drop(4);
                    return true;
                }
            }
        }
        return false;
    }

    function OXXXORightDiagonalConnected() {
        for (let row = 5; row > 3; row--) {
            for (let column = 0; column < 3; column++) {
                //         0
                //       0 !
                //     X !
                //   X
                // 0
                // !
                if (BOARD[row][column] === 0 && BOARD[row-1][column+1] === PLAYER && BOARD[row-2][column+2] === PLAYER && BOARD[row-3][column+3] === 0 && BOARD[row-4][column+4] === 0) {
                    if (BOARD[row-2][column+3] !== 0 && BOARD[row-3][column+4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
                                drop(column+3);
                                return true;
                            }
                        } else {
                            drop(column+3);
                            return true;
                        }
                    }
                }
                //         0
                //       X !
                //     X
                //   0
                // 0 !
                // !
                else if (BOARD[row][column] === 0 && BOARD[row-1][column+1] === 0 && BOARD[row-2][column+2] === PLAYER && BOARD[row-3][column+3] === PLAYER && BOARD[row-4][column+4] === 0) {
                    if (BOARD[row][column+1] !== 0 && BOARD[row-3][column+4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
                                drop(column+1);
                                return true;
                            }
                        } else {
                            drop(column+1);
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    function OXXXORightDiagonalSeparated() {
        for (let row = 5; row > 3; row--) {
            for (let column = 0; column < 3; column++) {
                //         0
                //       X !
                //     0
                //   X !
                // 0
                // !
                if (BOARD[row][column] === 0 && BOARD[row-1][column+1] === PLAYER && BOARD[row-2][column+2] === 0 && BOARD[row-3][column+3] === PLAYER && BOARD[row-4][column+4] === 0) {
                    if (BOARD[row-1][column+2] !== 0 && BOARD[row-3][column+4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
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
        return false;
    }

    function OXXXOLeftDiagonalConnected() {
        for (let row = 5; row > 3; row--) {
            for (let column = 6; column > 3; column--) {
                // 0
                // ! 0
                //   ! X
                //       X
                //         0
                //         !
                if (BOARD[row][column] === 0 && BOARD[row-1][column-1] === PLAYER && BOARD[row-2][column-2] === PLAYER && BOARD[row-3][column-3] === 0 && BOARD[row-4][column-4] === 0) {
                    if (BOARD[row-2][column-3] !== 0 && BOARD[row-3][column-4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
                                drop(column-3);
                                return true;
                            }
                        } else {
                            drop(column-3);
                            return true;
                        }
                    }
                }
                // 0
                // ! X
                //     X
                //       0
                //       ! 0
                //         !
                else if (BOARD[row][column] === 0 && BOARD[row-1][column-1] === 0 && BOARD[row-2][column-2] === PLAYER && BOARD[row-3][column-3] === PLAYER && BOARD[row-4][column-4] === 0) {
                    if (BOARD[row][column-1] !== 0 && BOARD[row-3][column-4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
                                drop(column-1);
                                return true;
                            }
                        } else {
                            drop(column-1);
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    function OXXXOLeftDiagonalSeparated() {
        for (let row = 5; row > 3; row--) {
            for (let column = 6; column > 3; column--) {
                // 0
                // ! X
                //     0
                //     ! X
                //         0
                //         !
                if (BOARD[row][column] === 0 && BOARD[row-1][column-1] === PLAYER && BOARD[row-2][column-2] === 0 && BOARD[row-3][column-3] === PLAYER && BOARD[row-4][column-4] === 0) {
                    if (BOARD[row-1][column-2] !== 0 && BOARD[row-3][column-4] !== 0) {
                        if (row < 5) {
                            if (BOARD[row+1][column] !== 0) {
                                drop(column-2);
                                return true;
                            }
                        } else {
                            drop(column-2);
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    return OXXXOHorizontalConnected() || OXXXOHorizontalSeparated() || OXXXORightDiagonalConnected() || OXXXORightDiagonalSeparated() || OXXXOLeftDiagonalConnected() || OXXXOLeftDiagonalSeparated();
}