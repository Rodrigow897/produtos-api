const pool = require('../database/db')

const getProdutos = async(_, res) => {
    try{
        const produtos = await pool.query('SELECT * FROM tb_produtos')
        res.status(201).json(produtos.rows)
    } catch (err) {
        console.error('Produtos não encontrados', err)
        res.status(500).json({error: 'Produtos não encontrados'})
    }
}

const createProdutos = async(req, res) => {
    const { nome, preco, estoque, categoria } = req.body
    try{
        const novoProduto = await pool.query(
            'INSERT INTO tb_produtos (nome, preco, estoque, categoria) VALUES ($1, $2, $3, $4) RETURNING *',
            [nome, preco, estoque, categoria]
        )
        res.status(201).json(novoProduto.rows[0])
    } catch (err) {
        console.error('Erro ao criar produto', err)
        res.status(500).json({error: 'Erro ao criar produto'})
    }
}

const updateProdutos = async(req, res) => {
    const { id } = req.params
    const { nome, preco, estoque, categoria } = req.body
    try{
        const produtoAtualizado = await pool.query(
            'UPDATE tb_produtos SET nome = $1, preco = $2, estoque = $3, categoria = $4 WHERE id = $5 RETURNING *',
            [nome, preco, estoque, categoria, id]
        )
    } catch (err) {
        console.error('Erro ao atualizar produto', err)
        res.status(500).json({error: 'Erro ao atualizar produto'})
    }
}

const deleteProdutos = async(req, res) => {
    const { id } = req.params
    try{
        await pool.query('DELETE FROM tb_produtos WHERE id = $1', [id])
        res.status(200).json({message: 'Produto deletado com sucesso'})
    } catch (err) {
        console.error('Erro ao deletar produto', err)
        res.status(500).json({error: 'Erro ao deletar produto'})
    }
}


module.exports = {
    getProdutos,
    createProdutos,
    updateProdutos,
    deleteProdutos
}