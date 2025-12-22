const gameBoard = require('../src/modules/utilities/gameBoard');

test('checks isShipHit returns correctly', ()=>{
    const gameBoardObj = gameBoard();
    expect(typeof gameBoardObj).toBe('object');
    const board = gameBoardObj.fillBoard();
    expect(Array.isArray(board)).toBe(true);
    console.log(board);
    const testBoard = [['','','','','','','','','',''],['','', 'battleship','', '', '', 'destroyer','destroyer','destroyer',''],['','','battleship','','','','','','',''],['','','battleship','','','','','','',''],['','','battleship','','','','','','',''],['','','carrier','','','patrol boat','patrol boat','','',''],['','','carrier','','','','','','',''],['','','carrier','','','', '','submarine','submarine','submarine'],['','','carrier','','','','','','',''],['','','carrier','','','','','','','']];
    //expect(gameBoardObj.receiveAttack(testBoard,[1,2])).toBe(true);
    //expect(gameBoardObj.receiveAttack(testBoard,[0,2])).toBe(false);
    expect(()=> gameBoardObj.receiveAttack(testBoard,[0])).toThrow('coordinates array should have a length of 2!');
    let ships = gameBoardObj.receiveAttack(testBoard,[1,2]);
    expect(ships[3].hits).toEqual(1);
    ships = gameBoardObj.receiveAttack(testBoard,[3,2]);
    expect(ships[3].hits).toEqual(2);
    ships = gameBoardObj.receiveAttack(testBoard,[2,2]);
    expect(ships[3].hits).toEqual(3);
})

test('checks all ships sunk', ()=>{
    const gameBoardObj = gameBoard();
    const board = gameBoardObj.fillBoard();
    gameBoardObj.shipsArray.forEach((ship)=> ship.hits = ship.length);
    expect(gameBoardObj.reportAllShipsSunk()).toBe(true);
    gameBoardObj.shipsArray[3].hits = 0;
    expect(gameBoardObj.reportAllShipsSunk()).toBe(false);
})