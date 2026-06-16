import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { snackService } from '../services/api';
import { ArrowLeft, Edit, Calendar, Info, Layers, Zap, Loader2 } from 'lucide-react';
import { DEMO_SNACKS } from '../services/demoSnacks';

const SnackDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [snack, setSnack] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSnack = async () => {
      try {
        const response = await snackService.getById(id);
        setSnack(response.data);
      } catch (err) {
        const demoSnack = DEMO_SNACKS.find(item => item.id === Number(id));

        if (demoSnack) {
          setSnack(demoSnack);
        } else {
          alert('Erro ao carregar detalhes.');
          navigate('/snacks');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSnack();
  }, [id, navigate]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <Loader2 className="w-12 h-12 text-chess-orange animate-spin" />
      <p className="text-gray-400">Carregando detalhes...</p>
    </div>
  );

  if (!snack) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Voltar ao Catálogo
        </button>
        {!snack.isDemo && (
          <Link to={`/snacks/edit/${snack.id}`} className="btn-secondary flex items-center gap-2">
            <Edit className="w-4 h-4" /> Editar Jogada
          </Link>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="space-y-6">
          <div className="aspect-square rounded-2xl overflow-hidden border border-gray-800 shadow-2xl">
            <img 
              src={snack.imagem || 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800'} 
              alt={snack.nome} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-gray-800 flex justify-around text-center">
            <div>
              <p className="text-gray-500 text-xs uppercase font-bold mb-1">Preço</p>
              <p className="text-chess-orange text-xl font-mono font-bold">R$ {snack.preco.toFixed(2)}</p>
            </div>
            <div className="w-px bg-gray-800"></div>
            <div>
              <p className="text-gray-500 text-xs uppercase font-bold mb-1">Complexidade</p>
              <p className="text-chess-gold text-xl font-mono font-bold">{snack.calorias}</p>
            </div>
            <div className="w-px bg-gray-800"></div>
            <div>
              <p className="text-gray-500 text-xs uppercase font-bold mb-1">Status</p>
              <span className={`text-sm font-bold px-2 py-0.5 rounded ${snack.disponivel ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                {snack.disponivel ? 'DISPONÍVEL' : 'INDISPONÍVEL'}
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-8">
          <div>
            <span className="text-chess-orange font-bold text-sm tracking-widest uppercase mb-2 block">
              {snack.categoria}
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">{snack.nome}</h1>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(snack.createdAt).toLocaleDateString()}</span>
              <span className="flex items-center gap-1"><Layers className="w-4 h-4" /> ID: #{snack.id}</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2 text-chess-gold">
              <Info className="w-5 h-5" /> Descrição Teórica
            </h3>
            <p className="text-gray-300 leading-relaxed text-lg italic">
              "{snack.descricao}"
            </p>
          </div>

          <div className="space-y-4 bg-[#2A2A2A] p-6 rounded-2xl border-l-4 border-chess-orange">
            <h3 className="text-xl font-bold flex items-center gap-2 text-chess-orange">
              <Zap className="w-5 h-5" /> Movimentos e Variantes
            </h3>
            <p className="font-mono text-gray-200 bg-black/30 p-4 rounded-lg">
              {snack.ingredientes}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnackDetailsPage;
