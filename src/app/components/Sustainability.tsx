import { Leaf, Droplets, Heart, MapPin } from 'lucide-react';

const impacts = [
  {
    icon: Leaf,
    stat: '100%',
    label: 'Libre de plástico',
    description: 'Cada barra elimina 2-3 botellas de plástico del medio ambiente'
  },
  {
    icon: Droplets,
    stat: '80%',
    label: 'Menos agua',
    description: 'El formato sólido requiere menos agua en su producción y transporte'
  },
  {
    icon: Heart,
    stat: '0',
    label: 'Químicos agresivos',
    description: 'Solo ingredientes naturales y seguros para ti y el planeta'
  },
  {
    icon: MapPin,
    stat: 'Local',
    label: 'Producción artesanal',
    description: 'Hecho en Yucatán con ingredientes de la región'
  }
];

export function Sustainability() {
  return (
    <section className="bg-[#7A9B76] py-16 md:py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl mb-4">
            Compromiso con el planeta
          </h3>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Cada champú sólido que eliges es un paso hacia un futuro más sostenible
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {impacts.map((impact, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <impact.icon size={32} className="text-white" />
              </div>
              <div className="text-4xl md:text-5xl mb-2">{impact.stat}</div>
              <div className="text-xl mb-3">{impact.label}</div>
              <p className="text-sm text-white/80 leading-relaxed">
                {impact.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h4 className="text-2xl md:text-3xl mb-4">
              Tu elección importa
            </h4>
            <p className="text-lg text-white/90 leading-relaxed">
              Al elegir MAYAVÉ, no solo cuidas tu cabello con ingredientes naturales, también contribuyes
              a reducir el desperdicio de plástico y apoyas la producción local y consciente. Cada pequeña
              acción suma para crear un impacto positivo en nuestro planeta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
