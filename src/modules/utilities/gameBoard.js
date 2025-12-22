const checkAvailableSpace = require("./checkAvailableSpace");
const createShipsNeeded = require("./createShipsNeeded");
const fillBoardSpaces = require("./fillBoardSpaces");
const generateCoordinates = require("./generateCoordinates");

function gameBoard(){
    const board = new Array(10).fill(null).map(()=> new Array(10).fill(""));
    const shipsArray = createShipsNeeded();
    let randomDirectionArr = [];
    const missedCoordinates = [];
    return{
        board,
        shipsArray,
        missedCoordinates,
        fillBoard(){
            shipsArray.forEach((ship)=>{
                const coordinates = generateCoordinates(board);
                board[coordinates[0]][coordinates[1]] = ship.type;
                const availableDirection = checkAvailableSpace(board,coordinates,ship);
                const randomDirection = fillBoardSpaces(board,ship,coordinates,availableDirection[0]);
                randomDirectionArr.push(randomDirection);
            })
            return board;
        },
        receiveAttack(boardArr,coordinates){
            if(coordinates.length !== 2) throw new Error('coordinates array should have a length of 2!');
            const [coordinateColumn,coordinateRow] = coordinates;
            const isShipHit = boardArr[coordinateColumn][coordinateRow] !== '' ? true : false;
            if (isShipHit){
                const shipType = boardArr[coordinateColumn][coordinateRow];
                const index = shipsArray.findIndex((ship)=> ship.type === shipType);
                shipsArray[index].hit();
            }
            else{
                missedCoordinates.push[coordinates];
            }
            return shipsArray;
        },
        reportAllShipsSunk(){
            return shipsArray.every((ship)=> ship.isSunk() === true);
        }
    }
}

module.exports = gameBoard;