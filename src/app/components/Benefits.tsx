import { Droplets, Leaf, Recycle, Sparkles, PackageCheck } from 'lucide-react';

const benefits = [
  {
    icon: Droplets,
    title: 'Controla grasa sebácea',
    description: 'Ayuda a regular la producción de grasa en el cuero cabelludo para un cabello más equilibrado.'
  },
  {
    icon: Sparkles,
    title: 'Reduce la caspa',
    description: 'Ingredientes naturales que ayudan a combatir y prevenir la caspa de forma efectiva.'
  },
  {
    icon: Leaf,
    title: 'Ingredientes naturales',
    description: 'Formulado con plantas y extractos botánicos de la región maya, sin químicos agresivos.'
  },
  {
    icon: Recycle,
    title: 'Libre de plástico',
    description: 'Formato sólido que elimina el plástico innecesario de tu rutina de cuidado personal.'
  },
  {
    icon: PackageCheck,
    title: 'Práctico y duradero',
    description: 'Un champú sólido equivale a 2-3 botellas de champú líquido. Perfecto para viajar.'
  }
];

export function Benefits() {
  return (
    <section className="bg-[#F5F1E8] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            Beneficios naturales
          </h3>
          <p className="text-lg text-[#8A7D6B] max-w-2xl mx-auto">
            Descubre todo lo que nuestro champú sólido puede hacer por tu cabello y el planeta
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-[#7A9B76]/10 rounded-full flex items-center justify-center mb-4">
                <benefit.icon size={28} className="text-[#7A9B76]" />
              </div>
              <h4 className="text-xl text-[#6B5E4C] mb-3">
                {benefit.title}
              </h4>
              <p className="text-[#8A7D6B] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
