function makeMove() {
    if (canWin(CURRENT_PLAYER)) return;
    else if (canWin(CURRENT_OPPONENT)) return;
    remainingMove();
}