const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const sampleSnacks = [
  {
    nome: 'Gambito da Dama Recusado',
    categoria: 'Abertura Fechada',
    descricao: 'Uma abertura sólida em que as pretas recusam o peão de c4 e disputam o centro com estrutura firme.',
    ingredientes: '1. d4 d5 2. c4 e6 3. Nc3 Nf6',
    preco: 29.9,
    imagem: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800',
    calorias: 450,
    disponivel: true,
  },
  {
    nome: 'Defesa Siciliana Najdorf',
    categoria: 'Defesa Siciliana',
    descricao: 'Linha agressiva contra 1. e4, criando contra-jogo no flanco da dama e muitas possibilidades táticas.',
    ingredientes: '1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6',
    preco: 49.9,
    imagem: 'https://images.unsplash.com/photo-1580541832626-2a7131ee809f?q=80&w=800',
    calorias: 780,
    disponivel: true,
  },
  {
    nome: 'Abertura Italiana',
    categoria: 'Abertura Italiana',
    descricao: 'Desenvolve rapidamente as peças menores e mira o ponto f7, ideal para entender ataque e desenvolvimento.',
    ingredientes: '1. e4 e5 2. Nf3 Nc6 3. Bc4',
    preco: 19.9,
    imagem: 'https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=800',
    calorias: 300,
    disponivel: true,
  },
  {
    nome: 'Defesa Francesa',
    categoria: 'Defesa Francesa',
    descricao: 'Estrutura resistente para as pretas, com tensão central e planos de contra-ataque contra a cadeia de peões.',
    ingredientes: '1. e4 e6 2. d4 d5',
    preco: 24.9,
    imagem: 'https://images.unsplash.com/photo-1560174038-da43ac74f01b?q=80&w=800',
    calorias: 520,
    disponivel: true,
  },
  {
    nome: 'Ataque Índio do Rei',
    categoria: 'Defesa Índia do Rei',
    descricao: 'Sistema flexível com fianqueto, roque rápido e ataque progressivo contra o centro adversário.',
    ingredientes: '1. Nf3 d5 2. g3 Nf6 3. Bg2',
    preco: 34.9,
    imagem: 'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=800',
    calorias: 610,
    disponivel: true,
  },
  {
    nome: 'Final de Rei e Peão',
    categoria: 'Finais Teóricos',
    descricao: 'Estudo essencial de oposição, casas-chave e conversão de vantagem mínima no final.',
    ingredientes: 'Rei ativo, oposição direta, casa de coroação e peão passado',
    preco: 14.9,
    imagem: 'https://images.unsplash.com/photo-1610555356070-d0efb6505f81?q=80&w=800',
    calorias: 260,
    disponivel: true,
  },
];

async function main() {
  for (const snack of sampleSnacks) {
    const existingSnack = await prisma.snack.findFirst({
      where: { nome: snack.nome },
    });

    if (!existingSnack) {
      await prisma.snack.create({ data: snack });
    }
  }

  console.log(`${sampleSnacks.length} exemplos de jogadas verificados.`);
}

main()
  .catch((error) => {
    console.error('Erro ao popular o banco:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
