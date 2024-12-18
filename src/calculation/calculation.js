function doubleDrop(column) {
    let BACKUP_BOARD = JSON.parse(JSON.stringify(BOARD));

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

    if (!checkForWin(BACKUP_BOARD, CURRENT_OPPONENT) === true) {
        drop(highestValueColumn());
        return true;
    } else {
        return false;
    }
}