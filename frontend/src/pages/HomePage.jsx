import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, Target } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-center overflow-hidden rounded-2xl">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=1200" 
            alt="Chess Board" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chess-dark to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-3xl px-4">
          <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter italic">
            DOMINE O <span className="text-chess-orange">TABULEIRO</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            O catálogo definitivo para mestres e entusiastas. Gerencie suas aberturas, táticas e variantes com a precisão de um Grande Mestre.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/snacks" className="btn-primary px-8 py-4 text-lg flex items-center gap-2">
              <Play className="w-5 h-5 fill-current" /> Ver Catálogo
            </Link>
            <Link to="/snacks/new" className="btn-secondary px-8 py-4 text-lg flex items-center gap-2">
              <Target className="w-5 h-5" /> Cadastrar Jogada
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-[#1E1E1E] p-8 rounded-xl border border-gray-800 hover:border-chess-gold transition-colors">
          <div className="bg-chess-gold/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <BookOpen className="text-chess-gold w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-4">Teoria de Aberturas</h3>
          <p className="text-gray-400">Explore as linhas mais sólidas e agressivas do xadrez moderno.</p>
        </div>
        <div className="bg-[#1E1E1E] p-8 rounded-xl border border-gray-800 hover:border-chess-orange transition-colors">
          <div className="bg-chess-orange/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <Target className="text-chess-orange w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-4">Táticas e Finais</h3>
          <p className="text-gray-400">Organize seus problemas de xeque-mate e sacrifícios brilhantes.</p>
        </div>
        <div className="bg-[#1E1E1E] p-8 rounded-xl border border-gray-800 hover:border-blue-500 transition-colors">
          <div className="bg-blue-500/10 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
            <Play className="text-blue-500 w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold mb-4">Análise de GM</h3>
          <p className="text-gray-400">Documente variantes complexas e estratégias de meio-jogo.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
