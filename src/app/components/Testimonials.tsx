import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'María Fernanda',
    location: 'Mérida, Yucatán',
    text: 'Tenía el cuero cabelludo muy graso y nada me funcionaba. Llevo dos meses usando MAYAVÉ y la diferencia es increíble. Mi cabello se mantiene limpio por más tiempo y me encanta el aroma natural.',
    rating: 5
  },
  {
    name: 'Carlos Rodríguez',
    location: 'Playa del Carmen',
    text: 'Me encanta que sea un producto local y natural. El formato sólido es perfecto para viajar y saber que no estoy generando plástico innecesario me hace sentir bien. Además, funciona de maravilla.',
    rating: 5
  },
  {
    name: 'Ana Sofía',
    location: 'Campeche',
    text: 'Sufría de caspa desde hace años. Probé muchos champús comerciales sin éxito. MAYAVÉ no solo me ayudó a reducir la caspa, sino que mi cabello se siente más fuerte y saludable. Lo recomiendo totalmente.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            Lo que dicen nuestros clientes
          </h3>
          <p className="text-lg text-[#8A7D6B] max-w-2xl mx-auto">
            Historias reales de personas que transformaron su cuidado capilar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#F5F1E8] rounded-2xl p-6 md:p-8 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[#B8704F] text-[#B8704F]" />
                ))}
              </div>

              <p className="text-[#6B5E4C] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="border-t border-[#D4C5A9] pt-4">
                <p className="text-[#6B5E4C]">{testimonial.name}</p>
                <p className="text-sm text-[#8A7D6B]">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-[#7A9B76]/10 px-6 py-4 rounded-full">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-[#B8704F] border-2 border-white"></div>
              ))}
            </div>
            <p className="text-[#6B5E4C]">
              <strong>+200</strong> clientes satisfechos en la Península de Yucatán
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
