const createShip = require("./createShip");

function createShipsNeeded(){
    const patrolBoat = createShip("patrol boat",2,1);
    const submarine = createShip("submarine",3,1);
    const destroyer = createShip("destroyer",3,1);
    const battleship = createShip("battleship",4,1);
    const carrier = createShip("carrier",5,1);
    return [patrolBoat,submarine,destroyer,battleship,carrier];
}

module.exports = createShipsNeeded;