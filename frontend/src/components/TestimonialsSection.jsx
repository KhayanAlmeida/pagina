import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Maria Silva",
      location: "São Paulo, SP",
      rating: 5,
      image: "https://images.unsplash.com/photo-1627161683077-e34782c24d81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHx3b21hbiUyMGhlYWRzaG90fGVufDB8fHx8MTc1NDAwMjcxMnww&ixlib=rb-4.1.0&q=85",
      text: "Nunca imaginei que seria tão fácil! Em apenas 1 semana já estava vendendo meus morangos do amor. O curso é muito completo e a Khayan explica tudo de forma super clara.",
      result: "Faturamento de R$ 1.200 no primeiro mês"
    },
    {
      name: "Ana Costa",
      location: "Rio de Janeiro, RJ", 
      rating: 5,
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHx3b21hbiUyMGhlYWRzaG90fGVufDB8fHx8MTc1NDAwMjcxMnww&ixlib=rb-4.1.0&q=85",
      text: "A técnica da casquinha crocante foi um divisor de águas! Meus clientes sempre elogiam e já tenho uma lista de espera. Recomendo muito este curso!",
      result: "Mais de 150 unidades vendidas"
    },
    {
      name: "Carla Mendes",
      location: "Belo Horizonte, MG",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMHBvcnRyYWl0fGVufDB8fHx8MTc1NDAwMjcxOHww&ixlib=rb-4.1.0&q=85",
      text: "Estava desempregada e este curso mudou minha vida. Hoje tenho minha própria marca de doces e uma renda extra consistente. Muito obrigada!",
      result: "Criou sua própria marca de doces"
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
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-200 to-red-200 rounded-full flex items-center justify-center mr-4">
                    <span className="text-strawberry-red font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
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