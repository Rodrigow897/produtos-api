const {Pool} = require('pg')

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'e-commerce',
    password: 'wcc@2023',
    port: 5432
})

pool.connect()
.then(() => console.log('Servidor conectado'))
.catch(err => console.log('Falha na conexão',err))

module.exports = pool