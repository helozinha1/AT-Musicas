const musicModel = require('../models/musicModel');

exports.getAllMusics = async (req, res) => {
    try {
        const musics = await musicModel.findAll();
        res.json(musics);
    } catch (err) {
        console.error(`Erro ao obter músicas: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
};

exports.createMusic = async (req, res) => {
    const { nome, cantor, ano_lancamento, url } = req.body;

    if (!nome || !cantor || !ano_lancamento || !url) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try {
        const newMusic = await musicModel.create(nome, cantor, ano_lancamento, url);
        res.status(201).json(newMusic);
    } catch (err) {
        console.error(`Erro ao criar musica: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
};

exports.updateMusic = async (req, res) => {
    const { id } = req.params;
    const { nome, cantor, ano_lancamento, url } = req.body;

    if (!nome || !cantor || !ano_lancamento || !url) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try {
        const updatedMusic = await musicModel.update(id, nome, cantor, ano_lancamento, url);
        if (!updatedMusic) {
            return res.status(404).json({ error: 'Musica não encontrada' });
        }
        res.json(updatedMusic);
    } catch (err) {
        console.error(`Erro ao atualizar musica: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
};

exports.deleteMusic = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedMusic = await musicModel.delete(id);
        if (!deletedMusic) {
            return res.status(404).json({ error: 'Musica não encontrada' });
        }
        res.json({ message: `Musica ${id} deletada com sucesso` });
    } catch (err) {
        console.error(`Erro ao deletar musica: ${err}`);
        res.status(500).json({ error: 'Erro Interno' });
    }
};