function remainingMove() {
    // Chooses the middle if possible
    if (availableColumn(3) !== -1) {
        drop(3);
        return;
    }

    let r = Math.random();
    if (r < 0.5) {
        // Left oriented
        if (availableColumn(2) !== -1) drop(2);
        else if (availableColumn(4) !== -1) drop(4);
        else if (availableColumn(1) !== -1) drop(1);
        else if (availableColumn(5) !== -1) drop(5);
        else if (availableColumn(0) !== -1) drop(0);
        else drop(6);
    } else {
        // Right oriented
        if (availableColumn(4) !== -1) drop(4);
        else if (availableColumn(2) !== -1) drop(2);
        else if (availableColumn(5) !== -1) drop(5);
        else if (availableColumn(1) !== -1) drop(1);
        else if (availableColumn(6) !== -1) drop(6);
        else drop(0);
    }
}

// Checks if the column is available
function availableColumn(column) {
    for (let row = 5; row >= 0; row--) {
        if (BOARD[row][column] === 0) {
            return row;
        }
    }
    return -1;
}