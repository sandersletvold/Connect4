function makeMove() {
    if (canWin(CURRENT_PLAYER)) return;
    else if (canWin(CURRENT_OPPONENT)) return;
    else if (OXXXOTrap(CURRENT_PLAYER)) return;
    else if (OXXXOTrap(CURRENT_OPPONENT)) return;
    drop(highestValueColumn());
}