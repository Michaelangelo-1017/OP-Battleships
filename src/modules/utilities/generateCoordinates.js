function generateCoordinates(array,result=[]){
    if(!Array.isArray(array)) throw new Error("First argument should be an array");
    if(!Array.isArray(result)) throw new Error("Second argument should be an array");
    if(result.length > 2) throw new Error("Second argument array length should be less than 3");
    if(result.length === 2 && array[result[0]][result[1]] === '') return result;
    else{
        if(result.length === 2){
            result = [];
        }
        const randomCoordinate = Math.floor(Math.random() * (10));
        result.push(randomCoordinate);
        return generateCoordinates(array,result);
    }
}

module.exports = generateCoordinates;