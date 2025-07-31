import React from 'react';
import { Heart } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-strawberry-red" fill="currentColor" />
            <span className="text-2xl font-bold strawberry-red">Morangos do Amor</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#beneficios" className="text-gray-700 hover:text-strawberry-red transition-colors">
              Benefícios
            </a>
            <a href="#produto" className="text-gray-700 hover:text-strawberry-red transition-colors">
              Produto
            </a>
            <a href="#depoimentos" className="text-gray-700 hover:text-strawberry-red transition-colors">
              Depoimentos
            </a>
            <a href="#garantia" className="text-gray-700 hover:text-strawberry-red transition-colors">
              Garantia
            </a>
          </nav>
          <a 
            href="https://pay.kiwify.com.br/PeSTug3"
            className="cta-button text-sm px-6 py-3"
            target="_blank"
            rel="noopener noreferrer"
          >
            Comprar Agora
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;