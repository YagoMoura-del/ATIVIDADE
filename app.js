require('dotenv').config();
const express = require('express');
const path = require('path');
const eventoRoutes = require('./routes/eventosRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos (public)
app.use(express.static('public'));

// Rota de teste
app.get('/', (req, res) => {
    res.json({ message: 'API EventoTech rodando com sucesso!' });
});

// Rota de teste para verificar
app.get('/test/:id', (req, res) => {
    res.json({ teste: 'funciona', id: req.params.id });
});

// Rotas
app.use('/eventos', eventoRoutes);

// Tratamento de erros 404
app.use((req, res) => {
    res.status(404).json({ error: 'Rota não encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
