import React from 'react';
import { Heart, Mail, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Heart className="h-8 w-8 text-strawberry-red" fill="currentColor" />
              <span className="text-2xl font-bold">Morangos do Amor</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transformando vidas através da arte doce dos morangos do amor. 
              Mais de 500 alunas já descobriram o segredo do sucesso com nossos cursos.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-strawberry-red transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-strawberry-red transition-colors">
                <MessageCircle className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-strawberry-red transition-colors">
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Úteis</h3>
            <ul className="space-y-2">
              <li>
                <a href="#beneficios" className="text-gray-300 hover:text-white transition-colors">
                  Benefícios
                </a>
              </li>
              <li>
                <a href="#produto" className="text-gray-300 hover:text-white transition-colors">
                  Sobre o Curso
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="text-gray-300 hover:text-white transition-colors">
                  Depoimentos
                </a>
              </li>
              <li>
                <a href="#garantia" className="text-gray-300 hover:text-white transition-colors">
                  Garantia
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Suporte</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 mb-4 md:mb-0">
              <p>© 2024 Morangos do Amor. Todos os direitos reservados.</p>
              <p className="text-sm mt-1">
                Criado com ❤️ por <span className="strawberry-red font-semibold">Khayan Almeida</span>
              </p>
            </div>
            <div className="text-center">
              <a 
                href="https://pay.kiwify.com.br/PeSTug3"
                className="cta-button text-sm px-6 py-3"
                target="_blank"
                rel="noopener noreferrer"
              >
                Garantir Vaga Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;