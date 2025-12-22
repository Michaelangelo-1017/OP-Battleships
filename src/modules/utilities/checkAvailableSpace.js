function checkAvailableSpace(array,coordinates,ship){
    if(coordinates.length < 2) return true;
    const arrayCopy = [...array];
    const availableDirection = {
        up: true,
        down: true,
        left: true,
        right: true
    }
    const [coordinateColumn, coordinateRow] = coordinates;
    const {length,width} = ship;
    if((coordinateColumn + 1) - length < 0){
        availableDirection.up = false;
    }
    else{
        for(let i = coordinateColumn - 1; i > coordinateColumn - length; i--){
            if(arrayCopy[i][coordinateRow] !== ''){
                availableDirection.up = false;
                break
            }
        }
    }
    if(coordinateColumn + length > 10){
        availableDirection.down = false;
    }
    else{
        for(let i = coordinateColumn + 1; i < coordinateColumn + length; i++){
            if(arrayCopy[i][coordinateRow] !== ''){
                availableDirection.down = false;
                break
            }
        }
    }
    if((coordinateRow + 1) - length < 0){
        availableDirection.left = false;
    }
    else{
        for(let i = coordinateRow - 1; i > coordinateRow - length; i--){
            if(arrayCopy[coordinateColumn][i] !== ''){
                availableDirection.left = false;
                break
            }
        }
    }
    if(coordinateRow + length > 10){
        availableDirection.right = false;
    }
    else{
        for(let i = coordinateRow + 1; i < coordinateRow + length; i++){
            if(arrayCopy[coordinateColumn][i] !== ''){
                availableDirection.right = false;
                break
            }
        }
    }
    const isBlocked = !Object.values(availableDirection).some(Boolean);
    return [availableDirection, isBlocked];
}

module.exports = checkAvailableSpace;