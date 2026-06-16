import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <ShieldAlert className="w-24 h-24 text-red-500 mb-6" />
      <h2 className="text-4xl font-bold mb-4">Xeque-Mate! (404)</h2>
      <p className="text-gray-400 mb-8 text-lg">Essa jogada não existe em nosso catálogo ou foi removida.</p>
      <Link to="/" className="btn-primary px-8 py-3">Voltar para a Base</Link>
    </div>
  );
};

export default NotFoundPage;
