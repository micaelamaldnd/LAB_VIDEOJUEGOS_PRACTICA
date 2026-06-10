const op = {
    "==": (a,b) => a == b ,
    "!=": (a,b) => a != b,
    ">": (a,b) => a > b,
    "<": (a,b) => a < b,
    ">=": (a,b) => a >= b,
    "<=": (a,b) => a <= b,
    "includes": (a,b) => Array.isArray(a) && a.includes(b)
}

const makeFiltro = (attribute, operator, value) => {
    if (!op[operator])
        throw new Error ("Operador no soportado")

    return (videojuego) => op[operator](videojuego[attribute], value)
}

module.exports = {makeFiltro}