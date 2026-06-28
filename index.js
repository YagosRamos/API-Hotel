const express = require('express');
const app = express();

// Ler Json
app.use(express.json());

// 1. Importa Router
const tipoQuartoRouter = require('./router/tipo_quarto_router');

app.use('/tipos-quarto', tipoQuartoRouter);

app.get('/', (req, res) => {
    res.send('Servidor do Hotel rodando na nova Arquitetura!');
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});