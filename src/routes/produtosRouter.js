const express = require('express');
const produtoController = require('../controllers/controllerProdutos');
const router = express.Router();

router.post('/', produtoController.createProdutos);
router.get('/', produtoController.getProdutos);
router.put('/:id', produtoController.updateProdutos);
router.delete('/:id', produtoController.deleteProdutos);

module.exports = router;