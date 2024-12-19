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

function rankedColumns() {
    let columns = []; // Array for å lagre kolonnenumre
    let values = [];  // Array for å lagre tilsvarende prioriteringsverdier

    // Finn gyldige kolonner og deres verdier
    for (let column = 0; column < 7; column++) {
        for (let row = 5; row >= 0; row--) {
            if (BOARD[row][column] === 0) {
                columns.push(column);
                values.push(PRIORITY_BOARD[row][column]);
                break; // Sjekk kun den nederste ledige raden
            }
        }
    }

    // Sorter kolonnene basert på verdiene i synkende rekkefølge
    for (let i = 0; i < values.length - 1; i++) {
        for (let j = i + 1; j < values.length; j++) {
            if (values[j] > values[i]) {
                // Bytt verdier
                [values[i], values[j]] = [values[j], values[i]];
                // Bytt tilsvarende kolonner
                [columns[i], columns[j]] = [columns[j], columns[i]];
            }
        }
    }

    console.log("Ranked Columns: "+columns);
    return columns;
}