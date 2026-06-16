import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import SnackListPage from './pages/SnackListPage';
import CreateSnackPage from './pages/CreateSnackPage';
import EditSnackPage from './pages/EditSnackPage';
import SnackDetailsPage from './pages/SnackDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/snacks" element={<SnackListPage />} />
            <Route path="/snacks/new" element={<CreateSnackPage />} />
            <Route path="/snacks/edit/:id" element={<EditSnackPage />} />
            <Route path="/snacks/:id" element={<SnackDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <footer className="bg-black py-6 border-t border-gray-900 text-center text-gray-500 text-sm">
          <p>&copy; 2026 Xadrez Nicola - Sistema de Catálogo Premium</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
