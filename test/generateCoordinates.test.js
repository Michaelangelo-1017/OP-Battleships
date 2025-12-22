const generateCoordinates = require('../src/modules/utilities/generateCoordinates');
const board = new Array(10).fill(null).map(()=> new Array(10).fill(""));

test('checks if an array was passed in first argument',()=>{
    expect(()=> generateCoordinates('board')).toThrow('First argument should be an array');
})

test('checks if an array was passed in second argument',()=>{
    expect(()=> generateCoordinates(board,2)).toThrow('Second argument should be an array');
})

test('checks if results.length is greater than 2',()=>{
    expect(()=> generateCoordinates(board,board)).toThrow('Second argument array length should be less than 3');
})

test('checks that length of result is 2',()=>{
    const res = generateCoordinates(board);
    expect(res.length).toBe(2);
})

test('checks that the function runs again if the coordinates produced are filled already in the array',()=>{
    board[3][4] = 'filled';
    const res = generateCoordinates(board,[3,4]);
    expect(res).not.toEqual([3,4]);
})