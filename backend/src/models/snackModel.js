const prisma = require('../config/prisma');

const SnackModel = {
  async getAll() {
    return await prisma.snack.findMany({
      orderBy: { createdAt: 'desc' }
    });
  },

  async getById(id) {
    return await prisma.snack.findUnique({
      where: { id: parseInt(id) }
    });
  },

  async getByCategory(categoria) {
    return await prisma.snack.findMany({
      where: { categoria },
      orderBy: { createdAt: 'desc' }
    });
  },

  async searchByName(nome) {
    return await prisma.snack.findMany({
      where: {
        nome: {
          contains: nome
        }
      },
      orderBy: { createdAt: 'desc' }
    });
  },

  async create(data) {
    return await prisma.snack.create({
      data: {
        ...data,
        preco: parseFloat(data.preco),
        calorias: parseInt(data.calorias),
        disponivel: data.disponivel === true || data.disponivel === 'true'
      }
    });
  },

  async update(id, data) {
    return await prisma.snack.update({
      where: { id: parseInt(id) },
      data: {
        ...data,
        preco: data.preco ? parseFloat(data.preco) : undefined,
        calorias: data.calorias ? parseInt(data.calorias) : undefined,
        disponivel: data.disponivel !== undefined ? (data.disponivel === true || data.disponivel === 'true') : undefined
      }
    });
  },

  async delete(id) {
    return await prisma.snack.delete({
      where: { id: parseInt(id) }
    });
  }
};

module.exports = SnackModel;
