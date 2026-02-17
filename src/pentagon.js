function calcArea(sideLength) {
    if(sideLength > 10000000) {
        throw new Error("Hiba! A szám túl nagy!")
    }
    if(sideLength <= 0) {
        throw new Error("Hiba! A szám túl kicsi!")
    }

    return Math.sqrt(25+10*Math.sqrt(5)) / 4 * Math.pow(sideLength, 2)
}

export { calcArea }