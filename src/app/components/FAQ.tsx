import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: '¿Para qué tipo de cabello es?',
    answer: 'MAYAVÉ está especialmente formulado para cabello graso y personas que sufren de caspa. Sin embargo, gracias a sus ingredientes naturales equilibrantes, funciona muy bien para todo tipo de cabello. Los ingredientes botánicos ayudan a regular la producción de grasa sin resecar.'
  },
  {
    question: '¿Realmente ayuda con la caspa?',
    answer: 'Sí. Los ingredientes naturales como la Chaya y la Hoja Santa tienen propiedades que ayudan a equilibrar el cuero cabelludo y reducir la caspa. Muchos de nuestros clientes han visto mejoras significativas después de 2-4 semanas de uso regular. Es importante ser constante.'
  },
  {
    question: '¿Cuánto tiempo dura un champú sólido?',
    answer: 'Un champú sólido de 80-90g equivale aproximadamente a 2-3 botellas de champú líquido de 250ml. La duración depende de la frecuencia de lavado y el largo del cabello, pero en promedio dura entre 2 y 3 meses con uso regular.'
  },
  {
    question: '¿Cómo se usa?',
    answer: 'Es muy sencillo: moja tu cabello con agua tibia, frota la barra directamente sobre tu cabello húmedo o genera espuma en tus manos, masajea suavemente el cuero cabelludo y enjuaga con abundante agua. Entre usos, guárdalo en un lugar seco para prolongar su vida útil.'
  },
  {
    question: '¿Hacen envíos en la Península de Yucatán?',
    answer: 'Sí, realizamos envíos a toda la Península de Yucatán (Yucatán, Quintana Roo y Campeche). El tiempo de entrega es de 3-5 días hábiles. También tenemos puntos de entrega en Mérida para compras locales.'
  },
  {
    question: '¿Es vegano y libre de crueldad animal?',
    answer: 'Sí, MAYAVÉ es completamente vegano y nunca probamos nuestros productos en animales. Todos nuestros ingredientes son de origen vegetal y sostenible.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            Preguntas frecuentes
          </h3>
          <p className="text-lg text-[#8A7D6B]">
            Todo lo que necesitas saber sobre MAYAVÉ
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#F5F1E8] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="text-lg text-[#6B5E4C] pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-[#7A9B76] transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-[#8A7D6B] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-6 bg-[#7A9B76]/10 rounded-2xl">
          <p className="text-[#6B5E4C] mb-2">
            ¿Tienes otra pregunta?
          </p>
          <a
            href="mailto:hola@mayave.mx"
            className="text-[#7A9B76] hover:text-[#6B8A67] underline"
          >
            Escríbenos a hola@mayave.mx
          </a>
        </div>
      </div>
    </section>
  );
}
