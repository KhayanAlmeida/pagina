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
    },
    {
      icon: <MessageCircle className="h-12 w-12 text-strawberry-red" />,
      title: "Dicas de venda no WhatsApp e Instagram",
      description: "Estratégias comprovadas para vender através das redes sociais e aumentar sua clientela."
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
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
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              🍓 Bônus Exclusivos Inclusos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 bg-strawberry-red rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">E-book de Embalagens</h4>
                  <p className="text-gray-600 text-sm">Guia completo de embalagens profissionais</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 bg-strawberry-red rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Planilha de Custos</h4>
                  <p className="text-gray-600 text-sm">Calcule seu lucro automaticamente</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 bg-strawberry-red rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Templates de Marketing</h4>
                  <p className="text-gray-600 text-sm">Posts prontos para redes sociais</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;