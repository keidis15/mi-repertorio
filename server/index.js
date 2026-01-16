const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

app.listen(3000, console.log("Server running on port 3000"));


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/index.html"));
});

//implementacon de lectura y escritura

app.get("/canciones", (req, res) => {
  const canciones = JSON.parse(fs.readFileSync("repertorio.json", "utf-8"));
  res.json(canciones);
});

app.post('/canciones', (req, res) => {
    const cancion = req.body;
    const canciones = JSON.parse(fs.readFileSync('repertorio.json'));
    canciones.push(cancion);
    fs.writeFileSync('repertorio.json', JSON.stringify(canciones, null, 2));
    res.json({ mensaje: 'Cancion Agregada correctamente' });
});


//implementacion de actualizacion y eliminacion

app.put('/canciones/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const nuevaCancion = req.body;
    const canciones = JSON.parse(fs.readFileSync('repertorio.json'));
    const index = canciones.findIndex(cancion => cancion.id === id);

    if (index !== -1) {
        canciones[index] = {...nuevaCancion, id: id};
        fs.writeFileSync('repertorio.json', JSON.stringify(canciones, null, 2));
        res.json({ mensaje: 'Cancion Actualizada correctamente' });
    } else {
        res.status(404).json({ mensaje: 'Cancion no encontrada' });
    }
});

app.delete('/canciones/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const canciones = JSON.parse(fs.readFileSync('repertorio.json'));
    const index = canciones.findIndex(cancion => cancion.id === id);
    if (index !== -1) {
        canciones.splice(index, 1);
        fs.writeFileSync('repertorio.json', JSON.stringify(canciones, null, 2));
        res.json({ mensaje: 'Cancion eliminada correctamente' });
    } else {
        res.status(404).json({ mensaje: 'Cancion no encontrada' });
    }
});
