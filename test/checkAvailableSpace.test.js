const checkAvailableSpace = require('../src/modules/utilities/checkAvailableSpace');
const createShip = require('../src/modules/utilities/createShip');

test('This checks the available space direction after a ship has been placed',()=>{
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
    const availableDirection = checkAvailableSpace(board,coordinates,ship);
    expect(typeof availableDirection[0]).toBe("object");
    expect(availableDirection[0].up).toBe(true);
    expect(availableDirection[0].down).toBe(true);
    expect(availableDirection[0].left).toBe(true);
    expect(availableDirection[0].right).toBe(true);
})