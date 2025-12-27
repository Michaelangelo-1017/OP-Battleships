
export function initEventListeners(){
    const boardCells = document.querySelectorAll('.board-cell');
    boardCells.forEach(cell => {
        cell.addEventListener('click', () => {
            if(cell.classList.contains('occupied')) {
                cell.classList.add('hit');
                console.log('Attack on cell:', cell.id);
            }
            else{
                cell.textContent = 'X';
                cell.classList.add('miss');
                console.log('Miss on cell:', cell.id);
            }
        });
    });
}


