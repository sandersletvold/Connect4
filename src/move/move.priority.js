function makeMove() {
    if (canWin(CURRENT_PLAYER)) return;
    else if (canWin(CURRENT_OPPONENT)) return;

    else if (OXXXO(CURRENT_PLAYER)) return;
    else if (OXXXO(CURRENT_OPPONENT)) return;

    else if (!doubleDrop(highestValueColumn())) {
        drop(highestValueColumn());
        return;
    }

    drop(0);
}