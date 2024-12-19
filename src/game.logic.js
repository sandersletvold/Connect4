// Global variables
let CURRENT_PLAYER = 1;
let CURRENT_OPPONENT = 2;
let MOVE_COUNT = 0;
let WINNER = false;
let MOVE_ORDER = [];
let BOARD =
    [
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0],
    ];

function drop(column) {
    // Prevents the player from making a move if the game is won
    if (WINNER === true) {
        return;
    }

    // Prevents the player from choosing a full column
    if (BOARD[0][column] !== 0) {
        return;
    }

    // Find the lowest empty row for the chosen column
    for (let row = 5; row >= 0; row--) {

        // Updates the backend array
        if (BOARD[row][column] === 0) {
            BOARD[row][column] = CURRENT_PLAYER;

            // Adds the move to the move order
            MOVE_ORDER.push(column);
            console.log("Move order: "+MOVE_ORDER);

            // Builds a string corresponding to the row and column of the chip
            let divId = `#pos-${row}-${column}`;

            // Updates the frontend board
            if (CURRENT_PLAYER === 1) $(divId).css("background-color", "red");
            else $(divId).css("background-color", "yellow");

            // Checks if a player has won after the move
            if (checkForWin(BOARD, CURRENT_PLAYER)) {
                if (CURRENT_PLAYER === 1) $("#player-info").html("Red won!");
                else $("#player-info").html("Yellow won!");

                WINNER = true;
                return;
            } else if (MOVE_COUNT === 41) {
                $("#player-info").html("Game ended in a draw");
                WINNER = true;
                return;
            }

            // Updates the current player text
            if (CURRENT_PLAYER === 1) $("#player-info").html("Yellow's turn");
            else $("#player-info").html("Red's turn");

            // Increases the move count, updates current player and updates current opponent
            MOVE_COUNT++;
            if (MOVE_COUNT % 2 === 0) {
                CURRENT_PLAYER = 1;
                CURRENT_OPPONENT = 2;
            }
            else {
                CURRENT_PLAYER = 2;
                CURRENT_OPPONENT = 1;
            }

            // Console logging of the backend array
            console.log(BOARD);

            // Breaks the loop to make sure a chip only is dropped once
            break;
        }
    }
}

// Delay function for reset animation of the frontend board
function delay() {
    return new Promise(resolve => setTimeout(resolve, 24));
}

// Resets both backend array and frontend board
async function resetGame() {
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 7; j++) {
            // Resets the backend array
            BOARD[i][j] = 0;

            // Resets the frontend board
            let divId = `#pos-${i}-${j}`;
            $(divId).css("background-color", "white");

            // Runs the delay function
            await delay();
        }
    }
    $("#player-info").html("Red's turn");
    WINNER = false;
    CURRENT_PLAYER = 1;
    CURRENT_OPPONENT = 2;
    MOVE_COUNT = 0;
}

// Checks if a player has won
function checkForWin(BOARD, PLAYER) {
    function checkRow() {
        for (let i = 5; i >= 0; i--) {
            for (let j = 0; j < 4; j++) {
                if (BOARD[i][j] === PLAYER && BOARD[i][j+1] === PLAYER && BOARD[i][j+2] === PLAYER && BOARD[i][j+3] === PLAYER) {
                    return true;
                }
            }
        }
        return false;
    }

    function checkColumn() {
        for (let i = 0; i < 7; i++) {
            for (let j = 5; j > 2; j--) {
                if (BOARD[j][i] === PLAYER && BOARD[j-1][i] === PLAYER && BOARD[j-2][i] === PLAYER && BOARD[j-3][i] === PLAYER) {
                    return true;
                }
            }
        }
        return false;
    }

    function checkRightDiagonal() {
        for (let i = 5; i > 2; i--) {
            for (let j = 0; j < 4; j++) {
                if (BOARD[i][j] === PLAYER && BOARD[i-1][j+1] === PLAYER && BOARD[i-2][j+2] === PLAYER && BOARD[i-3][j+3] === PLAYER) {
                    return true;
                }
            }
        }
        return false;
    }

    function checkLeftDiagonal() {
        for (let i = 5; i > 2; i--) {
            for (let j = 6; j > 2; j--) {
                if (BOARD[i][j] === PLAYER && BOARD[i-1][j-1] === PLAYER && BOARD[i-2][j-2] === PLAYER && BOARD[i-3][j-3] === PLAYER) {
                    return true;
                }
            }
        }
        return false;
    }

    // Returns true if either of the functions finds a won position
    return checkRow() || checkColumn() || checkRightDiagonal() || checkLeftDiagonal();
}

function previousMove() {
    if (MOVE_ORDER.length === 0) {
        return;
    }

    let previousColumn = MOVE_ORDER.pop();

    for (let row = 5; row >= 0; row--) {
        if (BOARD[row][previousColumn] !== 0) {
            if (row === 0 || BOARD[row-1][previousColumn] === 0) {
                takeBackMove(row, previousColumn);
                console.log("Take back: ["+row+"]["+previousColumn+"]");
                return;
            }
        }
    }
}

function takeBackMove(row, column) {
    BOARD[row][column] = 0;

    if (WINNER === true) {
        WINNER = false;
    }

    // Builds a string corresponding to the row and column of the chip
    let divId = `#pos-${row}-${column}`;

    $(divId).css("background-color", "white");

    // Updates the current player text
    if (CURRENT_PLAYER === 1) $("#player-info").html("Yellow's turn");
    else $("#player-info").html("Red's turn");

    // Increases the move count, updates current player and updates current opponent
    MOVE_COUNT--;
    if (MOVE_COUNT % 2 === 0) {
        CURRENT_PLAYER = 1;
        CURRENT_OPPONENT = 2;
    }
    else {
        CURRENT_PLAYER = 2;
        CURRENT_OPPONENT = 1;
    }

    // Console logging of the backend array
    console.log(BOARD);
}