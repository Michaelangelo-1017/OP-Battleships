import { initEventListeners } from '../src/modules/dom/initEventListeners';
import { displayBoard } from '../src/modules/dom/displayBoard';
import gameBoard from '../src/modules/utilities/gameBoard';
import '../src/styles/styles.css';

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded');
    console.log('Layout CSS should be applied');
    // Initialize game board
    const boardContainer = document.getElementById('board-container');
    const gameBoardInfo = gameBoard();
    gameBoardInfo.fillBoard();
    const board = gameBoardInfo.board;
    displayBoard(board, boardContainer);
    initEventListeners();
});