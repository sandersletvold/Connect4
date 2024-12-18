function doubleDrop(column) {
    let BACKUP_BOARD =
        [
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
        ];

    for (let row = 0; row < 6; row++) {
        for (let column = 0; column < 7; column++) {
            BACKUP_BOARD[row][column] = BOARD[row][column];
        }
    }

    // Find the lowest empty row for the chosen column
    for (let row = 5; row >= 0; row--) {

        // Updates the backend array
        if (BACKUP_BOARD[row][column] === 0) {
            BACKUP_BOARD[row][column] = CURRENT_PLAYER;
            if (row > 0) {
                BACKUP_BOARD[row-1][column] = CURRENT_OPPONENT;
            }

            // Breaks the loop to make sure a chip only is dropped once
            break;
        }
    }
    console.log(BACKUP_BOARD);
    if (checkForWin(BACKUP_BOARD, CURRENT_OPPONENT) === true) {
        return true;
    } else {
        console.log("Seier ble ikke funnet");
        return false;
    }
}