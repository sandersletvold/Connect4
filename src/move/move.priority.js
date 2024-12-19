function makeMove() {
    // The current player can win
    if (canWin(CURRENT_PLAYER)) return;

    // The current opponent can win and must be stopped
    else if (canWin(CURRENT_OPPONENT)) return;

    // The current player can set up a 0XXX0 trap
    else if (OXXXO(CURRENT_PLAYER)) return;

    // The opponent can set ut and a 0XXX0 trap and must be stopped
    else if (OXXXO(CURRENT_OPPONENT)) return;

    let columns = rankedColumns(); // Henter rangert liste over kolonner
    let moveMade = false;

    // Forsøk å utføre et trekk i høyest rangerte kolonner
    for (let i = 0; i < columns.length; i++) {
        if (doubleDrop(columns[i])) {
            moveMade = true;
            break;
        }
    }

    // Hvis ingen gode trekk ble funnet, legg brikken i den første tilgjengelige kolonnen
    if (!moveMade) {
        for (let i = 0; i < columns.length; i++) {
            if (BOARD[0][columns[i]] === 0) { // Sjekker om kolonnen er gyldig
                drop(columns[i]); // Utfører trekket
                break;
            }
        }
    }
}