import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-b from-[#F5F1E8] to-[#EAE4D3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-[#6B5E4C] mb-6">
              Tu cabello limpio, el planeta también
            </h2>
            <p className="text-lg md:text-xl text-[#8A7D6B] mb-8 leading-relaxed">
              Champú sólido artesanal inspirado en la sabiduría ancestral maya y los ingredientes naturales de Yucatán.
              Ayuda a controlar grasa y caspa mientras reduces el plástico innecesario.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('purchase')}
                className="px-8 py-4 bg-[#B8704F] text-white rounded-full hover:bg-[#A0624A] transition-all transform hover:scale-105"
              >
                Comprar ahora
              </button>
              <button
                onClick={() => scrollToSection('ingredients')}
                className="px-8 py-4 bg-[#7A9B76] text-white rounded-full hover:bg-[#6B8A67] transition-all transform hover:scale-105"
              >
                Conocer ingredientes
              </button>
            </div>
          </div>

          <div className="order-1 md:order-2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1756700413475-411f680fcafb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoZWFsdGh5JTIwc2hpbnklMjBoYWlyJTIwbmF0dXJhbCUyMHdvbWFufGVufDF8fHx8MTc3NjQ3MjUwMHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mujer con cabello natural saludable"
                className="w-full h-auto"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-40 md:h-40 bg-white rounded-2xl shadow-xl p-4 flex items-center justify-center">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1655767502472-4b494233037f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxuYXR1cmFsJTIwc29saWQlMjBzaGFtcG9vJTIwYmFyJTIwc29hcCUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzY0NzI0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Champú sólido MAYAVÉ"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-64 h-64 bg-[#7A9B76]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#B8704F]/10 rounded-full blur-3xl"></div>
    </section>
  );
}
