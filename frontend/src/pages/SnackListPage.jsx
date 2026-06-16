import React, { useState, useEffect } from 'react';
import { snackService } from '../services/api';
import SnackCard from '../components/SnackCard';
import { Search, Loader2, AlertCircle } from 'lucide-react';
import { DEMO_SNACKS } from '../services/demoSnacks';

const CATEGORIES = [
  'Abertura Aberta',
  'Abertura Fechada',
  'Abertura Semi-Aberta',
  'Abertura Semi-Fechada',
  'Defesa Siciliana',
  'Defesa Francesa',
  'Defesa Caro-Kann',
  'Defesa Índia do Rei',
  'Gambito da Dama',
  'Gambito do Rei',
  'Abertura Ruy Lopez',
  'Abertura Italiana',
  'Xadrez Blitz',
  'Xadrez Rápido',
  'Xadrez Clássico',
  'Variante de Computador',
  'Peça Coringa',
  'Estratégias de Meio-Jogo',
  'Finais Teóricos',
  'Problemas de Xeque-Mate',
  'Táticas de Sacrifício',
  'Análise de Grande Mestre',
];

const SnackListPage = () => {
  const [snacks, setSnacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const filterDemoSnacks = ({ term = '', category = '' } = {}) => {
    const normalizedTerm = term.trim().toLowerCase();

    return DEMO_SNACKS.filter(snack => {
      const matchesTerm = !normalizedTerm
        || snack.nome.toLowerCase().includes(normalizedTerm)
        || snack.descricao.toLowerCase().includes(normalizedTerm);
      const matchesCategory = !category || snack.categoria === category;

      return matchesTerm && matchesCategory;
    });
  };

  const applySnacks = (items) => {
    if (items.length === 0) {
      setSnacks(DEMO_SNACKS);
      setNotice('O banco conectou, mas ainda não tem registros. Mostrando exemplos locais de aberturas.');
      return;
    }

    setSnacks(items);
    setNotice(null);
  };

  const fetchSnacks = async () => {
    try {
      setLoading(true);
      const response = await snackService.getAll();
      applySnacks(response.data);
      setError(null);
    } catch (err) {
      setSnacks(DEMO_SNACKS);
      setNotice('A API respondeu com erro. Mostrando exemplos locais enquanto o banco é configurado.');
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnacks();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchSnacks();
      return;
    }

    try {
      setLoading(true);
      const response = await snackService.search(searchTerm);
      applySnacks(response.data);
      setError(null);
    } catch (err) {
      setSnacks(filterDemoSnacks({ term: searchTerm, category: selectedCategory }));
      setNotice('Busca feita nos exemplos locais porque a API não retornou dados.');
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = async (category) => {
    setSelectedCategory(category);
    if (!category) {
      fetchSnacks();
      return;
    }

    try {
      setLoading(true);
      const response = await snackService.getByCategory(category);
      applySnacks(response.data);
      setError(null);
    } catch (err) {
      setSnacks(filterDemoSnacks({ term: searchTerm, category }));
      setNotice('Filtro aplicado nos exemplos locais porque a API não retornou dados.');
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir esta jogada?')) {
      try {
        await snackService.delete(id);
        setSnacks(snacks.filter(s => s.id !== id));
      } catch (err) {
        setSnacks(snacks.filter(s => s.id !== id));
        setNotice('Item removido apenas da visualização local. Configure o banco para salvar exclusões de verdade.');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-3xl font-bold">Catálogo de <span className="text-chess-orange">Jogadas</span></h2>

        <form onSubmit={handleSearch} className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Pesquisar por nome..."
            className="w-full bg-[#2A2A2A] border border-gray-700 rounded-full py-2 px-10 focus:border-chess-orange outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
          <button type="submit" className="hidden">Buscar</button>
        </form>
      </div>

      <div className="flex flex-wrap gap-2 pb-4 overflow-x-auto">
        <button
          onClick={() => handleCategoryFilter('')}
          className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${!selectedCategory ? 'bg-chess-orange text-white' : 'bg-[#2A2A2A] text-gray-400 hover:bg-gray-700'}`}
        >
          Todas
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-chess-orange text-white' : 'bg-[#2A2A2A] text-gray-400 hover:bg-gray-700'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {notice && (
        <div className="bg-chess-gold/10 border border-chess-gold/40 p-4 rounded-lg flex items-center gap-3 text-chess-gold">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{notice}</p>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-12 h-12 text-chess-orange animate-spin" />
          <p className="text-gray-400">Carregando táticas...</p>
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border border-red-500/50 p-6 rounded-lg flex items-center gap-4 text-red-500">
          <AlertCircle className="w-8 h-8" />
          <p>{error}</p>
        </div>
      ) : snacks.length === 0 ? (
        <div className="text-center py-20 bg-[#1E1E1E] rounded-xl border border-dashed border-gray-700">
          <p className="text-gray-500 mb-4">Nenhuma jogada encontrada.</p>
          <button onClick={fetchSnacks} className="text-chess-orange hover:underline">Recarregar catálogo</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {snacks.map(snack => (
            <SnackCard key={snack.id} snack={snack} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SnackListPage;
