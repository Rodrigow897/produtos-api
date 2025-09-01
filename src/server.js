const express = require('express');
const app = express();
const produtosRoutes = require('./routes/produtosRouter');
const categoriasRoutes = require('./routes/categoriasRouter');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('bem vindo e-commerce API');
});

app.use('/produtos', produtosRoutes);
app.use('/categorias', categoriasRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server rodando na porta ${PORT}`);
});
