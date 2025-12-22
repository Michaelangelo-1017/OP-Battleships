function createShip(type,length,width){
    if(!/^[a-zA-Z\s]+$/.test(type)) throw new Error("Type must be a word!");
    if(typeof length !== "number") throw new Error("Length must be a number!");
    if(typeof width !== "number") throw new Error("Width must be a number!");
    if(!Number.isInteger(length) || !Number.isInteger(width)) throw new Error("Your length or width must be whole numbers!")
    if(length > 5 || length < 1) throw new Error('Ship cannot have a length less than 1 or greater than 5');
    if(width > 2 || width < 1) throw new Error('Ship cannot have a width less than 1 or greater than 2');
    type = type.toLowerCase();
    return {
        type,
        hits: 0,
        length,
        width,
        hit(){
            this.hits++
        },
        isSunk(){
            return this.hits === length * width;
        }
    }
}

module.exports = createShip;
