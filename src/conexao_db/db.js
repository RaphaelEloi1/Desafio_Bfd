const mysql = require('mysql2')
require('dotenv').config()

const conexao = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS, // Ajustado para coincidir com o .env
    database: process.env.DB_NAME
})

conexao.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao banco de dados:', err)
        return
    }
    console.log('Conexão bem-sucedida ao banco de dados!')
})

module.exports = conexao