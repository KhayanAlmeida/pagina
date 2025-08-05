import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="gradient-hero section-spacing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 text-yellow-400" fill="currentColor" />
            ))}
            <span className="ml-2 text-gray-600 font-medium">Mais de 300 alunas satisfeitas</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-shadow leading-tight">
            Aprenda a fazer{' '}
            <span className="strawberry-red">morangos do amor irresistíveis</span>{' '}
            mesmo começando do zero
          </h1>
          
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            Descubra a técnica profissional para fazer, embalar e vender morangos do amor 
            com acabamento perfeito
          </p>
          
          {/* Imagem dos morangos do amor */}
          <div className="mb-8">
            <img 
              src="https://customer-assets.emergentagent.com/job_descomplicando/artifacts/4juxi4mn_IMG_9251.JPG" 
              alt="Morangos do amor perfeitos"
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a 
              href="https://pay.kiwify.com.br/PeSTug3"
              className="cta-button pulse-animation flex items-center space-x-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Quero garantir minha vaga agora</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <div className="flex items-center space-x-2 text-gray-600">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">47 pessoas estão vendo esta página</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold strawberry-red">7 dias</div>
              <div className="text-gray-600">Garantia total</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold strawberry-red">Ilimitado</div>
              <div className="text-gray-600">Acesso vitalício</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl font-bold strawberry-red">24h</div>
              <div className="text-gray-600">Acesso imediato</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;