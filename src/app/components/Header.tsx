import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 bg-[#F5F1E8]/95 backdrop-blur-sm z-50 border-b border-[#D4C5A9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center">
            <h1 className="text-2xl md:text-3xl tracking-wide text-[#6B5E4C]">MAYAVÉ</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('about')} className="text-[#6B5E4C] hover:text-[#B8704F] transition-colors">
              Quiénes somos
            </button>
            <button onClick={() => scrollToSection('ingredients')} className="text-[#6B5E4C] hover:text-[#B8704F] transition-colors">
              Ingredientes
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-[#6B5E4C] hover:text-[#B8704F] transition-colors">
              Testimonios
            </button>
            <button
              onClick={() => scrollToSection('purchase')}
              className="px-6 py-2 bg-[#7A9B76] text-white rounded-full hover:bg-[#6B8A67] transition-colors"
            >
              Comprar
            </button>
            <button onClick={() => scrollToSection('footer')} className="text-[#6B5E4C] hover:text-[#B8704F] transition-colors">
              Contacto
            </button>
          </nav>

          <button
            className="md:hidden text-[#6B5E4C]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#D4C5A9]">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('about')} className="text-left text-[#6B5E4C] py-2">
                Quiénes somos
              </button>
              <button onClick={() => scrollToSection('ingredients')} className="text-left text-[#6B5E4C] py-2">
                Ingredientes
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-left text-[#6B5E4C] py-2">
                Testimonios
              </button>
              <button onClick={() => scrollToSection('purchase')} className="text-left text-[#6B5E4C] py-2">
                Comprar
              </button>
              <button onClick={() => scrollToSection('footer')} className="text-left text-[#6B5E4C] py-2">
                Contacto
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
