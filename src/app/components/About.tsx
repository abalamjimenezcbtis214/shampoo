import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-6">
              Inspirados en la sabiduría maya
            </h3>
            <p className="text-lg text-[#8A7D6B] mb-6 leading-relaxed">
              MAYAVÉ es una marca mexicana que nace del profundo respeto por la sabiduría ancestral maya
              y la riqueza natural de la Península de Yucatán.
            </p>
            <p className="text-lg text-[#8A7D6B] mb-6 leading-relaxed">
              Nuestra misión es crear productos de cuidado personal que sean efectivos, naturales y
              conscientes con el medio ambiente. Cada champú sólido es elaborado de manera artesanal,
              integrando ingredientes botánicos tradicionales con técnicas modernas.
            </p>
            <p className="text-lg text-[#8A7D6B] leading-relaxed">
              Creemos en reducir el impacto ambiental del cuidado personal, comenzando por eliminar
              el plástico innecesario y regresar a lo esencial: ingredientes puros que nutren tu cabello
              y respetan nuestro planeta.
            </p>
          </div>

          <div className="order-1 md:order-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1655767501998-11b28f43e97d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwc29saWQlMjBzaGFtcG9vJTIwYmFyJTIwc29hcCUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzY0NzI0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Productos naturales"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg mt-8">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1655767502772-2b2061e915c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxuYXR1cmFsJTIwc29saWQlMjBzaGFtcG9vJTIwYmFyJTIwc29hcCUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzY0NzI0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Ingredientes botánicos"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
