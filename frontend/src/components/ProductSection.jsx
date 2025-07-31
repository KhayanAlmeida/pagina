import React from 'react';
import { Play, Clock, Users, Award } from 'lucide-react';

const ProductSection = () => {
  return (
    <section id="produto" className="section-spacing bg-soft-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Transforme sua <span className="strawberry-red">paixão</span> em <span className="strawberry-red">profissão</span>
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              O curso "Descomplicando Morangos do Amor" é o mais completo treinamento online 
              para quem quer dominar esta arte doce e lucrativa. Com aulas práticas e didáticas, 
              você aprenderá desde o básico até técnicas avançadas.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <Play className="h-8 w-8 text-strawberry-red" />
                <div>
                  <div className="font-semibold text-gray-900">12 Vídeo-aulas</div>
                  <div className="text-gray-600 text-sm">Passo a passo completo</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-8 w-8 text-strawberry-red" />
                <div>
                  <div className="font-semibold text-gray-900">4 horas de conteúdo</div>
                  <div className="text-gray-600 text-sm">Aprenda no seu ritmo</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-strawberry-red" />
                <div>
                  <div className="font-semibold text-gray-900">Grupo VIP</div>
                  <div className="text-gray-600 text-sm">Suporte direto</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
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
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-pink-100 to-red-100 rounded-2xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 mx-auto">
                      <Play className="h-12 w-12 text-strawberry-red ml-1" fill="currentColor" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      Vídeo de Apresentação
                    </h3>
                    <p className="text-gray-600">
                      Conheça o curso e veja resultados reais
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-strawberry-red rounded-full opacity-20"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-pink-300 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;