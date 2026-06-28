const { Pool } = require('pg');

// Aqui configuramos as credenciais do seu banco local
const pool = new Pool({
    user: 'postgres', // Seu usuário do PostgreSQL
    host: 'localhost',
    database: 'hotel_db', // O nome do banco de dados que vamos criar
    password: 'senha123', // Coloque a senha do seu banco
    port: 5432,
});

module.exports = pool;