import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" className="bg-[#6B5E4C] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-8">
          <div className="md:col-span-2">
            <h2 className="text-3xl mb-4">MAYAVÉ</h2>
            <p className="text-white/80 mb-4 leading-relaxed max-w-md">
              Champú sólido artesanal inspirado en la sabiduría ancestral maya.
              Cuidado natural para tu cabello y el planeta.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="mailto:hola@mayave.mx"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg mb-4">Navegación</h4>
            <nav className="flex flex-col gap-2">
              <button onClick={() => scrollToSection('about')} className="text-white/80 hover:text-white text-left">
                Quiénes somos
              </button>
              <button onClick={() => scrollToSection('ingredients')} className="text-white/80 hover:text-white text-left">
                Ingredientes
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-white/80 hover:text-white text-left">
                Testimonios
              </button>
              <button onClick={() => scrollToSection('purchase')} className="text-white/80 hover:text-white text-left">
                Comprar
              </button>
            </nav>
          </div>

          <div>
            <h4 className="text-lg mb-4">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Mail size={20} className="mt-0.5 flex-shrink-0" />
                <a href="mailto:hola@mayave.mx" className="text-white/80 hover:text-white">
                  hola@mayave.mx
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={20} className="mt-0.5 flex-shrink-0" />
                <span className="text-white/80">
                  Mérida, Yucatán<br />México
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2026 MAYAVÉ. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm text-white/60">
              <a href="#" className="hover:text-white">Términos y condiciones</a>
              <a href="#" className="hover:text-white">Política de privacidad</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
