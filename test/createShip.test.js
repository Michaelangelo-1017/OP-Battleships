const createShip = require('../src/modules/utilities/createShip');

test("returns an object", ()=>{
    const result = createShip("patrol", 1, 1);
    expect(typeof result).toBe("object")
})

test('checks if ship type is a word', ()=> {
    expect(()=> createShip("patr1ol", 0, 1)).toThrow('Type must be a word!');
    expect(()=> createShip(0, 1)).toThrow('Type must be a word!');
});

test('checks if ship is created when length is less than 1', ()=>{
    expect(()=> createShip("patrol", 0, 1)).toThrow('Ship cannot have a length less than 1 or greater than 5');
    expect(()=> createShip("patrol", -1, 1)).toThrow('Ship cannot have a length less than 1 or greater than 5');
})

test('checks if ship is created when length is greater than 5', ()=>{
    expect(()=> createShip("patrol", 6, 1)).toThrow('Ship cannot have a length less than 1 or greater than 5');
    expect(()=> createShip("patrol", 7, 1)).toThrow('Ship cannot have a length less than 1 or greater than 5');
})

test('checks if argument is not a number', ()=>{
    expect(()=> createShip("patrol", "a", 1)).toThrow("Length must be a number!");
    expect(()=> createShip("patrol", "1", 1)).toThrow("Length must be a number!");
})

test('checks if ship is created when Width is less than 1', ()=>{
    expect(()=> createShip("patrol", 1, -1)).toThrow('Ship cannot have a width less than 1 or greater than 2');
    expect(()=> createShip("patrol", 1, 0)).toThrow('Ship cannot have a width less than 1 or greater than 2');
})

test('checks if ship is created when Width is greater than 2', ()=>{
    expect(()=> createShip("patrol", 3, 4)).toThrow('Ship cannot have a width less than 1 or greater than 2');
    expect(()=> createShip("patrol", 5, 3)).toThrow('Ship cannot have a width less than 1 or greater than 2');
})

test('checks if argument is not a number', ()=>{
    expect(()=> createShip("patrol", 2, "b")).toThrow("Width must be a number!");
    expect(()=> createShip("patrol", 4, "1")).toThrow("Width must be a number!");
})

test('checks if ship is created with correct properties', () => {
    const ship = createShip("patrol", 1, 1);
    expect(ship).toHaveProperty('hits', 0);
    expect(ship).toHaveProperty('length', 1);
    expect(ship).toHaveProperty('width', 1);
    expect(ship).toHaveProperty('type', "patrol");
    expect(typeof ship.hit).toBe('function');
    expect(typeof ship.isSunk).toBe('function');
    
    // Test the behavior
    ship.hit();
    expect(ship.hits).toBe(1);
    expect(ship.isSunk()).toBe(true);
});

test("checks if length or width is not an integer",()=>{
    expect(()=> createShip("patrol", 4.1, 1)).toThrow("Your length or width must be whole numbers!");
    expect(()=> createShip("patrol", 5, 1.4)).toThrow("Your length or width must be whole numbers!");
})