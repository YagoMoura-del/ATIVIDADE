// routes/eventosRoutes.js
const express = require('express');
const router = express.Router();
const eventosController = require('../controllers/eventosControllers');

// Busca específica (deve vir ANTES de /:id)
router.get('/buscar', eventosController.searchEventos);

// Lista todos os eventos
router.get('/', eventosController.getEventos);

// Cria um novo evento
router.post('/', eventosController.createEvento);

// Busca um evento específico por ID
router.get('/:id', eventosController.getEventoById);

// Atualiza um evento pelo ID
router.put('/:id', eventosController.updateEvento);

// Remove um evento pelo ID
router.delete('/:id', eventosController.deleteEvento);

module.exports = router;