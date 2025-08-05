import React from 'react';
import { Play, MessageCircle, Award } from 'lucide-react';

const ProductSection = () => {
  return (
    <section id="produto" className="section-spacing bg-soft-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            Transforme sua <span className="strawberry-red">paixão</span> em <span className="strawberry-red">profissão</span>
          </h2>
          
          <p className="text-lg text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
            O curso "Descomplicando Morangos do Amor" é o mais completo treinamento online 
            para quem quer dominar esta arte doce e lucrativa. Com aulas práticas e didáticas, 
            você aprenderá desde o básico até técnicas avançadas.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 max-w-2xl mx-auto">
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <Play className="h-8 w-8 text-strawberry-red" />
              <div>
                <div className="font-semibold text-gray-900">12 Vídeo-aulas</div>
                <div className="text-gray-600 text-sm">Passo a passo completo</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <MessageCircle className="h-8 w-8 text-strawberry-red" />
              <div>
                <div className="font-semibold text-gray-900">Suporte no WhatsApp</div>
                <div className="text-gray-600 text-sm">Suporte direto</div>
              </div>
            </div>
            <div className="flex items-center space-x-3 justify-center md:justify-start">
              <Award className="h-8 w-8 text-strawberry-red" />
              <div>
                <div className="font-semibold text-gray-900">Certificado</div>
                <div className="text-gray-600 text-sm">Reconhecimento profissional</div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <a 
              href="https://pay.kiwify.com.br/PeSTug3"
              className="cta-button pulse-animation"
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero garantir minha vaga agora
            </a>
            <p className="text-sm text-gray-600 mt-3">
              ✅ Acesso imediato após a compra
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;