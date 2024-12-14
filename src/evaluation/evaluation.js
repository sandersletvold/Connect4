let YELLOW_VALUE = 0;
let RED_VALUE = 0;
let PRIORITY_BOARD =
    [
        [3, 4, 5, 7, 5, 4, 3],
        [4, 6, 8, 10, 8, 6, 4],
        [5, 8, 11, 13, 11, 8, 5],
        [5, 8, 11, 13, 11, 8, 5],
        [4, 6, 8, 10, 8, 6, 4],
        [3, 4, 5, 7, 5, 4, 3],
    ];

function evaluatePosition() {
    for (let row = 0; row < 6; row++) {
        for (let column = 0; column < 7; column++) {
            if (BOARD[row][column] === 1) {
                RED_VALUE += PRIORITY_BOARD[row][column];
            } else if (BOARD[row][column] === 2) {
                YELLOW_VALUE += PRIORITY_BOARD[row][column];
            }
        }
    }
    console.log("Red's evaluation = "+RED_VALUE);
    console.log("Yellow's evaluation = "+YELLOW_VALUE);
}

function highestValueColumn() {
    let bestColumn = -1;
    let highestValue = -1;

    let secondBestColumn = -1;
    let secondHighestValue = -1;

    for (let column = 0; column < 7; column++) {
        for (let row = 5; row >= 0; row--) {
            if (BOARD[row][column] === 0) {
                let currentValue = PRIORITY_BOARD[row][column];
                if (currentValue > highestValue) {
                    // Oppdater nest beste før vi oppdaterer beste
                    secondHighestValue = highestValue;
                    secondBestColumn = bestColumn;

                    // Oppdater beste kolonne
                    highestValue = currentValue;
                    bestColumn = column;
                } else if (currentValue > secondHighestValue && currentValue < highestValue) {
                    // Oppdater nest beste kolonne
                    secondHighestValue = currentValue;
                    secondBestColumn = column;
                } else if (currentValue === highestValue) {
                    let r = Math.random();
                    if (r > 0.5) {
                        // Overfør beste til nest beste før vi endrer
                        secondHighestValue = highestValue;
                        secondBestColumn = bestColumn;

                        // Oppdater beste kolonne
                        bestColumn = column;
                    }
                } else if (currentValue === secondHighestValue) {
                    let r = Math.random();
                    if (r > 0.5) {
                        secondBestColumn = column;
                    }
                }
                break;
            }
        }
    }

    console.log("Best Column:", bestColumn, "Second Best Column:", secondBestColumn);
    return bestColumn; // Returnerer beste, men vi har også lagret nest beste
}