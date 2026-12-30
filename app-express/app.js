// Servidor principal de Visus Trip con Express (Turno 1 · Lía)
require('dotenv').config();
const express = require('express');
const app = express();
const PUERTO = process.env.PUERTO || 3000;

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Visus Trip con Express está funcionando');
});

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});