const SnackModel = require('../models/snackModel');

const handleServerError = (res, error, message) => {
  console.error(message, error);
  res.status(500).json({ error: message, details: error.message });
};

const isInvalidId = (id) => Number.isNaN(Number(id));

const snackController = {
  async index(req, res) {
    try {
      const snacks = await SnackModel.getAll();
      res.json(snacks);
    } catch (error) {
      handleServerError(res, error, 'Erro ao buscar jogadas');
    }
  },

  async show(req, res) {
    try {
      if (isInvalidId(req.params.id)) {
        return res.status(400).json({ error: 'ID invalido' });
      }

      const snack = await SnackModel.getById(req.params.id);
      if (!snack) return res.status(404).json({ error: 'Jogada nao encontrada' });

      res.json(snack);
    } catch (error) {
      handleServerError(res, error, 'Erro ao buscar jogada');
    }
  },

  async store(req, res) {
    try {
      const newSnack = await SnackModel.create(req.body);
      res.status(201).json(newSnack);
    } catch (error) {
      handleServerError(res, error, 'Erro ao criar jogada');
    }
  },

  async update(req, res) {
    try {
      if (isInvalidId(req.params.id)) {
        return res.status(400).json({ error: 'ID invalido' });
      }

      const updatedSnack = await SnackModel.update(req.params.id, req.body);
      res.json(updatedSnack);
    } catch (error) {
      handleServerError(res, error, 'Erro ao atualizar jogada');
    }
  },

  async destroy(req, res) {
    try {
      if (isInvalidId(req.params.id)) {
        return res.status(400).json({ error: 'ID invalido' });
      }

      await SnackModel.delete(req.params.id);
      res.status(204).send();
    } catch (error) {
      handleServerError(res, error, 'Erro ao excluir jogada');
    }
  },

  async findByCategory(req, res) {
    try {
      const snacks = await SnackModel.getByCategory(req.params.categoria);
      res.json(snacks);
    } catch (error) {
      handleServerError(res, error, 'Erro ao buscar por categoria');
    }
  },

  async search(req, res) {
    try {
      const snacks = await SnackModel.searchByName(req.params.nome);
      res.json(snacks);
    } catch (error) {
      handleServerError(res, error, 'Erro ao pesquisar jogadas');
    }
  },
};

module.exports = snackController;
