// controllers/eventosControllers.js
const eventoModel = require('../models/eventosModels');

// 1. READ (GET /eventos) - Buscar todos
exports.getEventos = async (req, res) => {
    try {
        const eventos = await eventoModel.findAll();
        res.json(eventos);
    } catch (err) {
        console.error('Erro ao buscar eventos:', err.message);
        console.error('Stack:', err.stack);
        res.status(500).json({ error: 'Erro interno ao buscar eventos', details: err.message });
    }
};

// 2. CREATE (POST /eventos) - Criar novo
exports.createEvento = async (req, res) => {
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;

    // Validação: Todos os campos são obrigatórios
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }

    try {
        const novoEvento = await eventoModel.create(nome, organizador, data_evento, capacidade, tipo, descricao);
        res.status(201).json(novoEvento);
    } catch (err) {
        console.error('Erro ao criar evento:', err);
        res.status(500).json({ error: 'Erro interno ao criar evento' });
    }
};

// 2.5 GET ESPECÍFICO (GET /eventos/:id) - Buscar um evento por ID
exports.getEventoById = async (req, res) => {
    const { id } = req.params;

    try {
        const resultado = await eventoModel.findById(id);
        
        if (!resultado) {
            return res.status(404).json({ error: 'Evento não encontrado.' });
        }
        
        res.json(resultado);
    } catch (err) {
        console.error('Erro ao buscar evento por ID:', err);
        res.status(500).json({ error: 'Erro interno ao buscar evento' });
    }
};

// 3. UPDATE (PUT /eventos/:id) - Atualizar existente
exports.updateEvento = async (req, res) => {
    const id = req.params.id;
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;

    // Validação mínima
    if (!nome || !organizador || !data_evento || !capacidade || !tipo || !descricao) {
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' });
    }

    try {
        const eventoAtualizado = await eventoModel.update(id, nome, organizador, data_evento, capacidade, tipo, descricao);

        if (!eventoAtualizado) {
            return res.status(404).json({ error: 'Evento não encontrado.' });
        }

        res.json(eventoAtualizado);
    } catch (err) {
        console.error('Erro ao atualizar evento:', err);
        res.status(500).json({ error: 'Erro interno ao atualizar o evento' });
    }
};

// 4. DELETE (DELETE /eventos/:id) - Remover existente
exports.deleteEvento = async (req, res) => {
    const { id } = req.params;

    try {
        const eventoRemovido = await eventoModel.delete(id);

        if (!eventoRemovido) {
            return res.status(404).json({ error: 'Evento não encontrado para exclusão.' });
        }

        res.json({ message: 'Evento removido com sucesso', evento: eventoRemovido });
    } catch (err) {
        console.error('Erro ao deletar evento:', err);
        res.status(500).json({ error: 'Erro interno ao deletar evento' });
    }
};

// 5. SEARCH (GET /eventos/buscar) - Buscar eventos por nome ou ID
exports.searchEventos = async (req, res) => {
    const { tipo, valor } = req.query;

    if (!tipo || !valor) {
        return res.status(400).json({ error: 'Parâmetros de busca são obrigatórios.' });
    }

    try {
        const eventos = await eventoModel.search(tipo, valor);
        res.json(eventos);
    } catch (err) {
        console.error('Erro ao buscar eventos:', err);
        res.status(500).json({ error: 'Erro interno ao buscar eventos' });
    }
};