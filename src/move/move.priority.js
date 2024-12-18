function makeMove() {
    // The current player can win
    if (canWin(CURRENT_PLAYER)) return;

    // The current opponent can win and must be stopped
    else if (canWin(CURRENT_OPPONENT)) return;

    // The current player can set up a 0XXX0 trap
    else if (OXXXO(CURRENT_PLAYER)) return;

    // The opponent can set ut and a 0XXX0 trap and must be stopped
    else if (OXXXO(CURRENT_OPPONENT)) return;

    // Drops piece in the highest priority column
    for (let i = 0; i < 7; i++) {
        if (doubleDrop(rankedColumns()[i])) {
            return;
        }
    }

    // Make it drop in a random column if there is no good columns
}