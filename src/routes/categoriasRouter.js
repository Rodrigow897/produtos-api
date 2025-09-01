const express = require('express')
const categoriaController = require('../controllers/controllerCategorias')
const router = express.Router()

router.post('/', categoriaController.createCategorias)
router.get('/', categoriaController.getCategorias)
router.put('/:id', categoriaController.updateCategorias)
router.delete('/:id', categoriaController.deleteCategorias)
router.get('/:categoriaId/produtos', categoriaController.getProdutosPorCategoria)

module.exports = router