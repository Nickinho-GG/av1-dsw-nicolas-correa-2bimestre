import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Edit, Trash2 } from 'lucide-react';

const SnackCard = ({ snack, onDelete }) => {
  return (
    <div className="card group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={snack.imagem || 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=500'}
          alt={snack.nome}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-2 py-1 rounded text-xs font-bold ${snack.disponivel ? 'bg-green-500' : 'bg-red-500'}`}>
            {snack.disponivel ? 'Disponível' : 'Indisponível'}
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2 gap-3">
          <h3 className="text-xl font-bold text-chess-gold truncate">{snack.nome}</h3>
          <span className="text-chess-orange font-mono whitespace-nowrap">R$ {snack.preco.toFixed(2)}</span>
        </div>
        <p className="text-gray-400 text-sm mb-2 line-clamp-2">{snack.descricao}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          <span className="bg-gray-700 text-gray-200 text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
            {snack.categoria}
          </span>
          {snack.isDemo && (
            <span className="bg-chess-gold/20 text-chess-gold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
              Exemplo local
            </span>
          )}
        </div>
        <div className="flex justify-between items-center border-t border-gray-700 pt-4 mt-2">
          <div className="flex gap-3">
            <Link to={`/snacks/${snack.id}`} title="Ver detalhes">
              <Eye className="w-5 h-5 text-blue-400 hover:text-blue-300 transition-colors" />
            </Link>
            {!snack.isDemo && (
              <Link to={`/snacks/edit/${snack.id}`} title="Editar">
                <Edit className="w-5 h-5 text-chess-gold hover:text-yellow-300 transition-colors" />
              </Link>
            )}
          </div>
          {!snack.isDemo && (
            <button
              onClick={() => onDelete(snack.id)}
              className="text-red-500 hover:text-red-400 transition-colors"
              title="Excluir"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SnackCard;
