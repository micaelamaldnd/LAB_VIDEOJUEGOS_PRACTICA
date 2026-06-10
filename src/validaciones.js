const validaciones = (videojuego) => {
    if (!videojuego.titulo || videojuego.titulo.length <= 3)
        return false
    if (!videojuego.precio || videojuego.precio <= 0)
        return false
    if (videojuego.stock == null || videojuego.stock < 0)
        return false
    if (!videojuego.plataformas || videojuego.plataformas.length === 0)
        return false
    if (!videojuego.genero)
        return false

    return true
}

module.exports = validaciones 