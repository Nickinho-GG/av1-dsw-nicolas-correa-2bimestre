import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-chess-dark border-b border-gray-800 py-4 px-6 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Trophy className="text-chess-orange w-8 h-8" />
          <h1 className="text-2xl font-bold tracking-tighter">
            XADREZ <span className="text-chess-orange">NICOLA</span>
          </h1>
        </Link>
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link to="/" className="hover:text-chess-orange transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/snacks" className="hover:text-chess-orange transition-colors">Catálogo</Link>
            </li>
            <li>
              <Link to="/snacks/new" className="btn-primary text-sm">Nova Jogada</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
