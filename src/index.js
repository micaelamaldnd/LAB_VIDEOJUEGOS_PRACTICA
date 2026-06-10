const express = require('express');
const videojuegos = require('../data/videojuegos.json')
const validaciones = require('./validaciones')
const {makeFiltro} = require('./filtros')

const PORT = 3009

const app = express()
app.use(express.json())

app.get('/videojuegos', (_, res) =>{
        res.status(200).json(videojuegos)
})

app.post('/videojuegos', (req, res) =>{
    const videojuego  = req.body
    if (!validaciones(videojuego)){
        return res.status(400).json({msj : "Datos invalidos"})
    }

    const ids = videojuegos.map(v => v.id)
    const id = Math.max(0, ...ids) + 1

    const nuevojuego = {id, ...videojuego, "activo" : true}
    videojuegos.push(nuevojuego)
    res.status(201).json(nuevojuego)

})

app.post ('/videojuegos/filtros', (req, res) => {  
    try{
        const fns = req.body.map(f => makeFiltro(f.attribute, f.operator, f.value))
        const resul = videojuegos.filter(v => fns.every(fn => fn(v)))

        res.status(200).json(resul)

    } catch(err){
        res.status(400).json({msj : err.message})
    }
})

app.get('/videojuegos/:id', (req, res)=>{
    const id = req.params.id
    if (isNaN(id)){
        return res.status(400).json({msj: "El id no es un numero"})
    }

    const juegoEncontrado = videojuegos.filter(v => v.id == id)
    
    if (juegoEncontrado.length === 0){
        return res.status(404).json({msj:"Videojuego no encontrado" })
    }

    res.status(200).json(juegoEncontrado)
})



app.listen(PORT, (err) =>{
    if(err){
        console.error(err.message)
        process.exit(1)
    }
    console.log(`LA APLICACION ESTA ESCUCHANDO POR EL PUERTO: ${PORT}`)
})
