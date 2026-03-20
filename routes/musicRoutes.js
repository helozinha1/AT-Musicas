const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

// http://localhost:3000/musicas
router.get('/', musicController.getAllMusics);

// http://localhost:3000/musicas
router.post('/', musicController.createMusic);

// http://localhost:3000/musicas/:id
router.put('/:id', musicController.updateMusic);

// http://localhost:3000/musicas/:id
router.delete('/:id', musicController.deleteMusic);

module.exports = router;