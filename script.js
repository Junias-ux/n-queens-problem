/*
The N-Queens problem asks you to place N queens on an N×N chessboard so that no two queens attack each other (no two share a row, column, or diagonal).
*/

/*
You should have a function named dfsNQueens.
The function should accept exactly one argument: an integer n.
If n is less than 1, the function should return an empty array ([]).
The function should return a list of solutions; each solution is itself a list of length n, where the element at index i is the column index (0-based) of the queen in row i.
*/

function dfsNQueens(n){
    if (n < 1) return [];
    const solutions = [];
    const queens = new Array(n).fill(-1);
    const columns = new Set();
    const diagonals = new Set();
    const antiDiagonals = new Set();

    function backtrack(row) {
        if (row === n) {
            solutions.push(queens.slice());
            return;
        }
        for (let col = 0; col < n; col++) {
            if (columns.has(col) || diagonals.has(row - col) || antiDiagonals.has(row + col)) {
                continue;
            }
            queens[row] = col;
            columns.add(col);
            diagonals.add(row - col);
            antiDiagonals.add(row + col);

            backtrack(row + 1);

            queens[row] = -1;
            columns.delete(col);
            diagonals.delete(row - col);
            antiDiagonals.delete(row + col);
        }
    }

    backtrack(0);
    return solutions;
}

console.log(dfsNQueens(1));
