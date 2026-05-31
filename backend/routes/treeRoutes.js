// backend/routes/treeRoutes.js
const express = require('express');
const router = express.Router();
const { obtenerAncestros } = require('../controllers/treeController');

// Definición del endpoint analítico de linaje ascendente
router.get('/personas/:personaId/ancestros', obtenerAncestros);

module.exports = router;