import React from 'react';
import { CheckCircle, TrendingUp, Shield, MessageCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <CheckCircle className="h-12 w-12 text-strawberry-red" />,
      title: "Receita testada e aprovada",
      description: "Fórmula desenvolvida e testada por especialistas, garantindo sempre o melhor resultado."
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-strawberry-red" />,
      title: "Receitas exclusivas e aprovadas",
      description: "Fórmulas desenvolvidas e testadas por especialistas, garantindo sempre o melhor resultado."
    },
    {
      icon: <Shield className="h-12 w-12 text-strawberry-red" />,
      title: "Técnica para casquinha crocante",
      description: "Segredo profissional para casquinha que não mela e mantém a crocância por mais tempo."
    }
  ];

  return (
    <section id="beneficios" className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O que você vai <span className="strawberry-red">aprender</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Um curso completo com tudo que você precisa para dominar a arte dos morangos do amor
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="benefit-card hover-lift p-6 text-center bg-white border-gray-100">
              <CardContent className="p-0">
                <div className="flex justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-soft-pink rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              🍓 Bônus Exclusivos Inclusos
            </h3>
            
            {/* Imagens dos bônus lado a lado */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_descomplicando/artifacts/up2pb664_IMG_9787.JPG" 
                  alt="Maracujá do Amor"
                  className="w-full max-w-xs mx-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
                <h4 className="font-semibold text-gray-900 mt-3 text-lg">Maracujá do Amor</h4>
                <p className="text-gray-600 text-sm">Domine a técnica secreta do Maracujá do Amor e encante seus clientes com um produto irresistível!</p>
              </div>
              
              <div className="text-center">
                <img 
                  src="https://customer-assets.emergentagent.com/job_descomplicando/artifacts/7eonp4lt_IMG_0013_jpg.JPG" 
                  alt="Chocolate do Amor"
                  className="w-full max-w-xs mx-auto rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
                />
                <h4 className="font-semibold text-gray-900 mt-3 text-lg">Chocolate do Amor</h4>
                <p className="text-gray-600 text-sm">Um diferencial pra você ir além do que a maioria das confeiteiras estão fazendo</p>
              </div>
            </div>
            
            <p className="text-gray-700 text-center">
              <strong>Aprenda a fazer essas delícias extras que vão multiplicar seus lucros!</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;