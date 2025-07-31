import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      location: "São Paulo, SP",
      rating: 5,
      image: "https://customer-assets.emergentagent.com/job_descomplicando/artifacts/vidr4e77_image.png",
      text: "Eu amei cada receita, além da explicação de cada detalhe que tem na apostila, falto testar o Brownie mas com esse resultado já sei que é maravilhoso",
      result: "Resultado incrível nos doces"
    },
    {
      name: "Ana Costa",
      location: "Rio de Janeiro, RJ", 
      rating: 5,
      image: "https://customer-assets.emergentagent.com/job_descomplicando/artifacts/797opu4n_image.png",
      text: "Eu estou completamente apaixonada com o e-book de Faça e venda que adquiri com vocês. A riqueza de detalhes que o e-book entrega é surreal. Todas as dicas são extremamente válidas, receitas lucrativas e infalíveis",
      result: "Transferência de conhecimento incrível"
    },
    {
      name: "Carla Mendes",
      location: "Belo Horizonte, MG",
      rating: 5,
      image: "https://customer-assets.emergentagent.com/job_descomplicando/artifacts/f79z7hf6_image.png",
      text: "Meu pudim saiu perfeito! Obrigada @Suporte Confeitaria Ana Teodoro por toda ajuda e atenção",
      result: "Pudim perfeito na primeira tentativa"
    }
  ];

  return (
    <section id="depoimentos" className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            O que nossas <span className="strawberry-red">alunas dizem</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Histórias reais de transformação e sucesso
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="testimonial-card hover-lift bg-white border-gray-100 relative overflow-hidden">
              <CardContent className="p-8">
                <Quote className="h-8 w-8 text-strawberry-red mb-4 opacity-60" />
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                
                <div className="bg-soft-pink p-4 rounded-lg mb-6">
                  <p className="text-sm font-semibold text-gray-800">
                    📈 Resultado: {testimonial.result}
                  </p>
                </div>
                
                <div className="flex items-center">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Junte-se a mais de <span className="strawberry-red">500 alunas</span> satisfeitas
            </h3>
            <p className="text-gray-700 mb-6">
              Seja a próxima história de sucesso! Comece hoje mesmo sua jornada no mundo dos morangos do amor.
            </p>
            <a 
              href="https://pay.kiwify.com.br/PeSTug3"
              className="cta-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              Quero me juntar ao grupo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;