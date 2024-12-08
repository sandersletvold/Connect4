let CURRENT_PLAYER = 1;
let MOVE_COUNT = 0;
let WINNER = false;
let BOT = false;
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
    if (WINNER === true) {
        return;
    }
    // The chosen column is not available
    if (BOARD[0][column] !== 0) {
        return;
    }

    // Finding the available spot for the chip
    for (let i = 5; i >= 0; i--) {

        // Updates the array
        if (BOARD[i][column] === 0) {
            BOARD[i][column] = CURRENT_PLAYER;

            // Finds the div of the chip
            let divId = `#pos-${i}-${column}`;

            // Changes the background color
            if (CURRENT_PLAYER === 1) $(divId).css("background-color", "red");
            else $(divId).css("background-color", "yellow");

            if (checkForWin()) {
                if (CURRENT_PLAYER === 1) $("#player-info").html("Red won!")
                else $("#player-info").html("Yellow won!")

                WINNER = true;
                return;
            }

            // Changes the current player text
            if (CURRENT_PLAYER === 1) $("#player-info").html("Yellow's turn");
            else $("#player-info").html("Red's turn");

            // Increases the move count
            MOVE_COUNT++;

            // Changes the player
            if (MOVE_COUNT % 2 === 0) CURRENT_PLAYER = 1;
            else CURRENT_PLAYER = 2;

            // Prints the game state
            console.log(BOARD);

            // Breaks the loop
            break;
        }
    }
}

// Delay for reseting the frontend board
function delay() {
    return new Promise(resolve => setTimeout(resolve, 24));
}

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
}

function checkForWin() {
    return checkRow() || checkColumn() || checkRightDiagonal() || checkLeftDiagonal();
}

function checkRow() {
    for (let i = 5; i >= 0; i--) {
        for (let j = 0; j < 4; j++) {
            if (BOARD[i][j] === CURRENT_PLAYER && BOARD[i][j+1] === CURRENT_PLAYER && BOARD[i][j+2] === CURRENT_PLAYER && BOARD[i][j+3] === CURRENT_PLAYER) {
                return true;
            }
        }
    }
    return false;
}

function checkColumn() {
    for (let i = 0; i < 7; i++) {
        for (let j = 5; j > 2; j--) {
            if (BOARD[j][i] === CURRENT_PLAYER && BOARD[j-1][i] === CURRENT_PLAYER && BOARD[j-2][i] === CURRENT_PLAYER && BOARD[j-3][i] === CURRENT_PLAYER) {
                return true;
            }
        }
    }
    return false;
}

function checkRightDiagonal() {
    for (let i = 5; i > 2; i--) {
        for (let j = 0; j < 4; j++) {
            if (BOARD[i][j] === CURRENT_PLAYER && BOARD[i-1][j+1] === CURRENT_PLAYER && BOARD[i-2][j+2] === CURRENT_PLAYER && BOARD[i-3][j+3] === CURRENT_PLAYER) {
                return true;
            }
        }
    }
    return false;
}

function checkLeftDiagonal() {
    for (let i = 5; i > 2; i--) {
        for (let j = 6; j > 2; j--) {
            if (BOARD[i][j] === CURRENT_PLAYER && BOARD[i-1][j-1] === CURRENT_PLAYER && BOARD[i-2][j-2] === CURRENT_PLAYER && BOARD[i-3][j-3] === CURRENT_PLAYER) {
                return true;
            }
        }
    }
    return false;
}