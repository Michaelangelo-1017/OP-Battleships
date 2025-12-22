const fillBoardSpaces = require('../src/modules/utilities/fillBoardSpaces');
const createShip = require('../src/modules/utilities/createShip');

test('gets correct filtered directions in an array',()=>{
    const board = [
        [
            '', '', '', '', '', '', '', '', '', ''
        ], [
            '', '', '', '', '', '', '', '', '', ''
        ], ['', '', '', '', 'carrier', '', 'submarine', '', '', ''],
        ['', '', '', 'battleship', '', '', '', '', '', ''],
        [
            '', '', '', '', '', '', '', '', '', ''
        ], [
            '', '', '', '', '', '', '', '', '', ''
        ], ['', '', '', '', '', '', '', 'patrol boat', '', ''],
        [
            '', '', '', 'destroyer', '', '', '', '', '', ''
        ], [
            '', '', '', '', '', '', '', '', '', ''
        ]
    ];
    const coordinates = [6,7];
    const ship = createShip("patrol boat",2,1);
    const availableDirection = { up: true, down: false, left: true, right: false };
    const res = fillBoardSpaces(board,ship,coordinates,availableDirection);
    expect([res]).toEqual(['up'] || ['left']);
})