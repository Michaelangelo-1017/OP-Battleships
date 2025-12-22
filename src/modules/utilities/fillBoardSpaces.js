function fillBoardSpaces(boardArray,ship,coordinates,availableDirection){
    const [coordinateColumn, coordinateRow] = coordinates;
    const {type,length,width} = ship;
    const availableDirectionArr = [];
    for (const direction in availableDirection){
        if(availableDirection[direction]) availableDirectionArr.push(direction);
    }
    const randomDirection = availableDirectionArr[Math.floor(Math.random() * availableDirectionArr.length)];
    if(randomDirection === 'up'){
        for(let i = coordinateColumn - 1; i > coordinateColumn - length; i--){
            boardArray[i][coordinateRow] = type;
        }
    }
    else if(randomDirection === 'down'){
        for(let i = coordinateColumn + 1; i < coordinateColumn + length; i++){
            boardArray[i][coordinateRow] = type;
        }
    }
    else if(randomDirection === 'left'){
        for(let i = coordinateRow - 1; i > coordinateRow - length; i--){
            boardArray[coordinateColumn][i] = type;
        }
    }
    else if(randomDirection === 'right'){
        for(let i = coordinateRow + 1; i < coordinateRow + length; i++){
            boardArray[coordinateColumn][i] = type;
        }
    }
    return randomDirection;
}

module.exports = fillBoardSpaces;