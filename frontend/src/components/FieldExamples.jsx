export const FORM_FIELD_EXAMPLES = {
  nome: [
    'Gambito da Dama Recusado',
    'Defesa Siciliana Najdorf',
    'Abertura Italiana',
  ],
  categoria: [
    'Abertura Fechada',
    'Defesa Siciliana',
    'Finais Teóricos',
  ],
  descricao: [
    'Controla o centro com peões e prepara o desenvolvimento das peças.',
    'Cria jogo dinâmico no flanco da dama com chances de contra-ataque.',
    'Prioriza segurança do rei e pressão gradual sobre casas centrais.',
  ],
  ingredientes: [
    '1. d4 d5 2. c4 e6',
    '1. e4 c5 2. Nf3 d6',
    '1. e4 e5 2. Nf3 Nc6 3. Bc4',
  ],
  preco: ['19.90', '29.90', '49.90'],
  calorias: ['250', '450', '700'],
  imagem: [
    'https://exemplo.com/gambito-dama.jpg',
    'https://exemplo.com/defesa-siciliana.jpg',
    'https://exemplo.com/abertura-italiana.jpg',
  ],
  disponivel: [
    'Marcado para publicar no catálogo',
    'Desmarcado para manter como rascunho',
    'Marcado quando a análise estiver pronta',
  ],
};

const FieldExamples = ({ items }) => (
  <p className="text-xs text-gray-500 leading-relaxed">
    Exemplos: {items.join(' | ')}
  </p>
);

export default FieldExamples;
