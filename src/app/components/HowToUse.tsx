import { Droplet, Hand, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: Droplet,
    number: '01',
    title: 'Moja tu cabello',
    description: 'Humedece completamente tu cabello con agua tibia'
  },
  {
    icon: Hand,
    number: '02',
    title: 'Frota o genera espuma',
    description: 'Frota la barra directamente sobre tu cabello o genera espuma en tus manos'
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Masajea y enjuaga',
    description: 'Masajea suavemente el cuero cabelludo y enjuaga con abundante agua'
  }
];

export function HowToUse() {
  return (
    <section className="bg-[#EAE4D3] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            ¿Cómo usar tu champú sólido?
          </h3>
          <p className="text-lg text-[#8A7D6B] max-w-2xl mx-auto">
            Tan sencillo como contar hasta tres
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-md h-full">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 bg-[#B8704F]/10 rounded-full flex items-center justify-center">
                    <step.icon size={28} className="text-[#B8704F]" />
                  </div>
                  <span className="text-5xl font-light text-[#D4C5A9]">{step.number}</span>
                </div>
                <h4 className="text-xl text-[#6B5E4C] mb-3">
                  {step.title}
                </h4>
                <p className="text-[#8A7D6B] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 w-12 h-0.5 bg-[#D4C5A9]"></div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-[#7A9B76]/10 rounded-2xl text-center">
          <p className="text-[#6B5E4C]">
            💡 <strong>Tip:</strong> Guarda tu champú en un lugar seco entre usos para prolongar su duración
          </p>
        </div>
      </div>
    </section>
  );
}
