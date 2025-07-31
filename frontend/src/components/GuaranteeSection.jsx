import React from 'react';
import { Shield, Clock, RefreshCw } from 'lucide-react';

const GuaranteeSection = () => {
  return (
    <section id="garantia" className="section-spacing bg-soft-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="h-20 w-20 text-strawberry-red mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            <span className="strawberry-red">100% Garantido</span> ou seu dinheiro de volta
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sua satisfação é nossa prioridade. Temos tanta confiança no nosso curso que oferecemos garantia total.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Clock className="h-8 w-8 text-strawberry-red" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">7 Dias Completos</h3>
            <p className="text-gray-600">
              Você tem uma semana inteira para testar o curso e ver os resultados
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <RefreshCw className="h-8 w-8 text-strawberry-red" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Processo Simples</h3>
            <p className="text-gray-600">
              Se não ficar satisfeita, basta enviar um e-mail e devolvemos 100% do valor
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Shield className="h-8 w-8 text-strawberry-red" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Sem Riscos</h3>
            <p className="text-gray-600">
              Investimento 100% protegido. Você não tem nada a perder, apenas a ganhar
            </p>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              🛡️ Nossa Promessa para Você
            </h3>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Se após 7 dias você não estiver completamente satisfeita com o conteúdo do curso, 
              se não conseguir fazer morangos do amor perfeitos seguindo nossas técnicas, ou se por 
              qualquer motivo não ficar feliz com sua compra, nós devolvemos 100% do seu dinheiro. 
              <strong className="strawberry-red"> Sem perguntas, sem complicações.</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a 
                href="https://pay.kiwify.com.br/PeSTug3"
                className="cta-button pulse-animation"
                target="_blank"
                rel="noopener noreferrer"
              >
                Começar agora sem riscos
              </a>
              <div className="text-sm text-gray-600">
                ✅ Garantia de 7 dias • ✅ Suporte completo • ✅ Acesso imediato
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuaranteeSection;