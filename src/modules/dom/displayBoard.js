export function displayBoard(board, container) {
    board.forEach((row, rowIndex) => {
        const rowElement = document.createElement('div');
        rowElement.className = 'board-row';
        row.forEach((cell, cellIndex) => {
            const cellElement = document.createElement('div');
            cellElement.id = `cell-${rowIndex}-${cellIndex}`;
            cellElement.className = 'board-cell';
            cellElement.textContent = cell.slice(0,3);
            if(cell !== ''){
                cellElement.classList.add('occupied');
            }
            container.appendChild(cellElement);
        });
    });
}