# Xadrez Nicola - Catálogo de Aberturas, Peças e Variantes

Este projeto é um sistema completo para gerenciamento de táticas de xadrez, desenvolvido como parte da avaliação **AV1 - Desenvolvimento de Sistemas WEB**. O sistema permite cadastrar, listar, editar e excluir jogadas (aberturas, defesas, estratégias) utilizando uma arquitetura moderna e profissional.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** com **Express**
- **Prisma ORM**
- **MySQL** (Banco de dados)
- **Arquitetura MVC** (Model-View-Controller)

### Frontend
- **React** (Vite)
- **Tailwind CSS** (Estilização)
- **Axios** (Integração com API)
- **Lucide React** (Ícones)
- **React Router Dom** (Navegação SPA)

---

## 📂 Estrutura do Projeto

```text
xadrez-nicola/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma      # Modelagem do Banco de Dados
│   ├── src/
│   │   ├── config/            # Configurações (Prisma)
│   │   ├── controllers/       # Lógica de controle (SnackController)
│   │   ├── models/            # Abstração de dados (SnackModel)
│   │   ├── routes/            # Definição de rotas da API
│   │   ├── app.js             # Configuração do Express
│   │   └── server.js          # Inicialização do servidor
│   └── .env                   # Variáveis de ambiente
└── frontend/
    ├── src/
    │   ├── components/        # Componentes reutilizáveis
    │   ├── pages/             # Páginas da aplicação
    │   ├── services/          # Integração com API (Axios)
    │   ├── App.jsx            # Rotas e estrutura principal
    │   └── main.jsx           # Entrada do React
    └── tailwind.config.js     # Configuração do Tailwind
```

---

## 🛠️ Instalação e Configuração

### 1. Requisitos Prévios
- Node.js instalado
- MySQL Server rodando localmente

### 2. Configuração do Backend
1. Acesse a pasta do backend:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure o arquivo `.env`:
   - Renomeie `.env.example` para `.env`
   - Ajuste a `DATABASE_URL` com suas credenciais do MySQL:
     `DATABASE_URL="mysql://usuario:senha@localhost:3306/xadrez_nicola"`
4. Execute as migrações do Prisma para criar as tabelas:
   ```bash
   npx prisma migrate dev --name init
   ```
5. Inicie o servidor:
   ```bash
   npm run dev
   ```
   A API estará disponível em `http://localhost:3001`.

### 3. Configuração do Frontend
1. Acesse a pasta do frontend:
   ```bash
   cd ../frontend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie a aplicação:
   ```bash
   npm run dev
   ```
   O frontend estará disponível em `http://localhost:5173`.

---

## 📌 Funcionalidades
- **Listagem Completa**: Visualização de todas as jogadas cadastradas.
- **Filtros Inteligentes**: Filtragem por categorias reais de xadrez (Siciliana, Gambito da Dama, etc).
- **Busca em Tempo Real**: Pesquisa de jogadas por nome.
- **CRUD Completo**: Cadastro, edição e exclusão de táticas.
- **Design Premium**: Interface inspirada em plataformas como Chess.com e Lichess, com tema escuro e detalhes em laranja/ouro.
- **Responsividade**: Layout adaptável para dispositivos móveis e desktop.

---

## 📝 Detalhes Acadêmicos (Mapeamento de Campos)
Para atender aos requisitos do projeto original (Snack), os campos foram mapeados da seguinte forma:
- `nome`: Nome da abertura/jogada.
- `categoria`: Tipo de abertura ou tática.
- `descricao`: Explicação teórica da jogada.
- `ingredientes`: Sequência de movimentos (notação algébrica).
- `preco`: Valor simbólico de mercado da tática.
- `calorias`: Nível de complexidade (pontuação).
- `imagem`: URL da imagem ilustrativa do tabuleiro.

---
Desenvolvido para a disciplina de Desenvolvimento de Sistemas WEB.
