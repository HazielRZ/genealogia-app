// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const treeRoutes = require('./routes/treeRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de infraestructura
app.use(cors({
    origin: 'http://localhost:5173' // Dirección por defecto del servidor de desarrollo de Vite
}));
app.use(express.json());

// Inyección de las rutas del grafo genealógico bajo el prefijo global /api
app.use('/api', treeRoutes);

// Manejo de rutas no parametrizadas (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Recurso HTTP no localizado.' });
});

app.listen(PORT, () => {
    console.log(`[Servidor Corriendo]: API REST activa en http://localhost:${PORT}`);
});