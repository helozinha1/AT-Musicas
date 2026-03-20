const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

// Agora acessível em GET http://localhost:3000/musicas
router.get('/', musicController.getAllMusics);

// Agora acessível em POST http://localhost:3000/musicas
router.post('/', musicController.createMusic);

// Agora acessível em PUT http://localhost:3000/musicas/:id
router.put('/:id', musicController.updateMusic);

// Agora acessível em DELETE http://localhost:3000/musicas/:id
router.delete('/:id', musicController.deleteMusic);

module.exports = router;