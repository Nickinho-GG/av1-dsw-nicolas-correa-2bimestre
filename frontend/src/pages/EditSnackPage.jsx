import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { snackService } from '../services/api';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import FieldExamples, { FORM_FIELD_EXAMPLES } from '../components/FieldExamples';

const CATEGORIES = [
  "Abertura Aberta", "Abertura Fechada", "Abertura Semi-Aberta", "Abertura Semi-Fechada",
  "Defesa Siciliana", "Defesa Francesa", "Defesa Caro-Kann", "Defesa Índia do Rei",
  "Gambito da Dama", "Gambito do Rei", "Abertura Ruy Lopez", "Abertura Italiana",
  "Xadrez Blitz", "Xadrez Rápido", "Xadrez Clássico", "Variante de Computador",
  "Peça Coringa", "Estratégias de Meio-Jogo", "Finais Teóricos", "Problemas de Xeque-Mate",
  "Táticas de Sacrifício", "Análise de Grande Mestre"
];

const EditSnackPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    descricao: '',
    ingredientes: '',
    preco: '',
    imagem: '',
    calorias: '',
    disponivel: true
  });

  useEffect(() => {
    const fetchSnack = async () => {
      try {
        const response = await snackService.getById(id);
        setFormData(response.data);
      } catch (err) {
        alert('Erro ao carregar dados da jogada.');
        navigate('/snacks');
      } finally {
        setLoading(false);
      }
    };
    fetchSnack();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await snackService.update(id, formData);
      navigate('/snacks');
    } catch (err) {
      alert('Erro ao atualizar a jogada.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <Loader2 className="w-12 h-12 text-chess-orange animate-spin" />
      <p className="text-gray-400">Carregando dados...</p>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="bg-[#1E1E1E] border border-gray-800 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold mb-8">Editar <span className="text-chess-orange">Jogada</span></h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Nome da Jogada</label>
              <input 
                required
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
              />
              <FieldExamples items={FORM_FIELD_EXAMPLES.nome} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Categoria</label>
              <select 
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <FieldExamples items={FORM_FIELD_EXAMPLES.categoria} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Descrição Teórica</label>
            <textarea 
              required
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              rows="3"
              className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
            ></textarea>
            <FieldExamples items={FORM_FIELD_EXAMPLES.descricao} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Movimentos / Variantes</label>
            <textarea 
              required
              name="ingredientes"
              value={formData.ingredientes}
              onChange={handleChange}
              rows="2"
              className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
            ></textarea>
            <FieldExamples items={FORM_FIELD_EXAMPLES.ingredientes} />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Preço (R$)</label>
              <input 
                required
                type="number"
                step="0.01"
                name="preco"
                value={formData.preco}
                onChange={handleChange}
                className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
              />
              <FieldExamples items={FORM_FIELD_EXAMPLES.preco} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Complexidade</label>
              <input 
                required
                type="number"
                name="calorias"
                value={formData.calorias}
                onChange={handleChange}
                className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
              />
              <FieldExamples items={FORM_FIELD_EXAMPLES.calorias} />
            </div>
            <div className="space-y-2 pt-8">
              <div className="flex items-center gap-3">
                <input 
                  type="checkbox"
                  id="disponivel"
                  name="disponivel"
                  checked={formData.disponivel}
                  onChange={handleChange}
                  className="w-5 h-5 accent-chess-orange"
                />
                <label htmlFor="disponivel" className="text-sm font-bold text-gray-400 uppercase">Disponível</label>
              </div>
              <FieldExamples items={FORM_FIELD_EXAMPLES.disponivel} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">URL da Imagem</label>
            <input 
              name="imagem"
              value={formData.imagem}
              onChange={handleChange}
              className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
            />
            <FieldExamples items={FORM_FIELD_EXAMPLES.imagem} />
          </div>

          <button 
            type="submit" 
            disabled={saving}
            className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-lg"
          >
            {saving ? <Loader2 className="animate-spin" /> : <Save />} Atualizar Jogada
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditSnackPage;
