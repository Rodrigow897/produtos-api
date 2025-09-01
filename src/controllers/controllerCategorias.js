const pool = require('../database/db')

const getCategorias = async(_, res) => {
    try{
        const categorias = await pool.query('SELECT * FROM tb_categorias')
        res.status(201).json(categorias.rows)
    } catch (err) {
        console.error('Categorias não encontradas', err)
        res.status(500).json({error: 'Categorias não encontradas'})
    }
}

const createCategorias = async(req, res) => {
    const { nome } = req.body
    try{
        const novaCategoria = await pool.query(
            'INSERT INTO tb_categorias (nome) VALUES ($1) RETURNING *',
            [nome]
        )
        res.status(201).json(novaCategoria.rows[0])
    } catch (err) {
        console.error('Erro ao criar categoria', err)
        res.status(500).json({error: 'Erro ao criar categoria'})
    }
}

const updateCategorias = async(req, res) => {
    const { id } = req.params
    const { nome } = req.body
    try{
        const categoriaAtualizada = await pool.query(
            'UPDATE tb_categorias SET nome = $1 WHERE id = $2 RETURNING *',
            [nome, id]
        )
        res.status(200).json(categoriaAtualizada.rows[0])
    } catch (err) {
        console.error('Erro ao atualizar categoria', err)
        res.status(500).json({error: 'Erro ao atualizar categoria'})
    }
}

const deleteCategorias = async(req, res) => {
    const { id } = req.params
    try{
        await pool.query('DELETE FROM tb_categorias WHERE id = $1', [id])
        res.status(200).json({message: 'Categoria deletada com sucesso'})
    } catch (err) {
        console.error('Erro ao deletar categoria', err)
        res.status(500).json({error: 'Erro ao deletar categoria'})
    }
}

const getProdutosPorCategoria = async(req, res) => {
    const { categoriaId } = req.params
    try{
        const produtos = await pool.query(
            'SELECT * FROM tb_produtos WHERE categoria = $1',
            [categoriaId]
        )
        res.status(200).json(produtos.rows)
    } catch (err) {
        console.error('Erro ao buscar produtos por categoria', err)
        res.status(500).json({error: 'Erro ao buscar produtos por categoria'})
    }
}

module.exports = {
    getCategorias,
    createCategorias,
    updateCategorias,
    deleteCategorias,
    getProdutosPorCategoria
}