import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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

const CreateSnackPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    categoria: CATEGORIES[0],
    descricao: '',
    ingredientes: '',
    preco: '',
    imagem: '',
    calorias: '',
    disponivel: true
  });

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
      setLoading(true);
      await snackService.create(formData);
      navigate('/snacks');
    } catch (err) {
      alert('Erro ao salvar a jogada. Verifique os campos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Voltar
      </button>

      <div className="bg-[#1E1E1E] border border-gray-800 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold mb-8">Cadastrar Nova <span className="text-chess-orange">Jogada</span></h2>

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
                placeholder="Ex: Gambito da Dama Recusado"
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
              placeholder="Descreva a importância e o conceito desta jogada..."
            ></textarea>
            <FieldExamples items={FORM_FIELD_EXAMPLES.descricao} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Movimentos / Variantes (Ingredientes)</label>
            <textarea 
              required
              name="ingredientes"
              value={formData.ingredientes}
              onChange={handleChange}
              rows="2"
              className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
              placeholder="Ex: 1. d4 d5 2. c4 e6..."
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
                placeholder="0.00"
              />
              <FieldExamples items={FORM_FIELD_EXAMPLES.preco} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Complexidade (Calorias)</label>
              <input 
                required
                type="number"
                name="calorias"
                value={formData.calorias}
                onChange={handleChange}
                className="w-full bg-[#2A2A2A] border border-gray-700 rounded-lg p-3 focus:border-chess-orange outline-none"
                placeholder="Ex: 450"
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
              placeholder="https://exemplo.com/foto.jpg"
            />
            <FieldExamples items={FORM_FIELD_EXAMPLES.imagem} />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 flex items-center justify-center gap-2 text-lg"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Save />} Salvar Jogada
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateSnackPage;
