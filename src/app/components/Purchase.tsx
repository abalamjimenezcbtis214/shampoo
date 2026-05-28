import { useState } from 'react';
import { Check, Minus, Plus, ShieldCheck, Truck, Leaf } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Purchase() {
  const [quantity, setQuantity] = useState(1);

  const price = 250;
  const total = price * quantity;

  const handleIncrement = () => setQuantity(q => q + 1);
  const handleDecrement = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <section id="purchase" className="bg-[#F5F1E8] py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            Llévate MAYAVÉ a casa
          </h3>
          <p className="text-lg text-[#8A7D6B] max-w-2xl mx-auto">
            Transforma tu rutina de cuidado capilar con ingredientes naturales de Yucatán
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-[#EAE4D3] p-8 flex items-center justify-center">
                <div className="w-full max-w-sm">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1655767503178-f0e4851694f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxuYXR1cmFsJTIwc29saWQlMjBzaGFtcG9vJTIwYmFyJTIwc29hcCUyMGJvdGFuaWNhbHxlbnwxfHx8fDE3NzY0NzI0OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Champú sólido MAYAVÉ"
                    className="w-full h-auto rounded-2xl shadow-lg"
                  />
                </div>
              </div>

              <div className="p-8 md:p-12">
                <h4 className="text-2xl md:text-3xl text-[#6B5E4C] mb-2">
                  Champú Sólido MAYAVÉ
                </h4>
                <p className="text-[#8A7D6B] mb-6">
                  Champú sólido artesanal con Chaya, Hoja Santa y Mandarina.
                  Ideal para cabello graso y control de caspa.
                </p>

                <div className="mb-6">
                  <div className="text-3xl md:text-4xl text-[#B8704F] mb-1">
                    ${price} <span className="text-xl text-[#8A7D6B]">MXN</span>
                  </div>
                  <p className="text-sm text-[#8A7D6B]">Peso aproximado: 80-90g</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-[#6B5E4C]">
                    <Check size={20} className="text-[#7A9B76]" />
                    <span>Ingredientes 100% naturales</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B5E4C]">
                    <Check size={20} className="text-[#7A9B76]" />
                    <span>Equivale a 2-3 botellas de champú líquido</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B5E4C]">
                    <Check size={20} className="text-[#7A9B76]" />
                    <span>Libre de sulfatos y parabenos</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#6B5E4C]">
                    <Check size={20} className="text-[#7A9B76]" />
                    <span>Producción artesanal en Yucatán</span>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-[#6B5E4C] mb-2">Cantidad</label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={handleDecrement}
                      className="w-10 h-10 rounded-full border-2 border-[#D4C5A9] text-[#6B5E4C] hover:bg-[#F5F1E8] transition-colors flex items-center justify-center"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="text-2xl text-[#6B5E4C] w-12 text-center">{quantity}</span>
                    <button
                      onClick={handleIncrement}
                      className="w-10 h-10 rounded-full border-2 border-[#D4C5A9] text-[#6B5E4C] hover:bg-[#F5F1E8] transition-colors flex items-center justify-center"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-[#F5F1E8] rounded-xl">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-[#6B5E4C]">Total:</span>
                    <span className="text-2xl text-[#B8704F]">${total} MXN</span>
                  </div>
                </div>

                <button className="w-full py-4 bg-[#B8704F] text-white rounded-full hover:bg-[#A0624A] transition-all transform hover:scale-105 mb-4">
                  Comprar ahora
                </button>

                <button className="w-full py-4 bg-[#7A9B76] text-white rounded-full hover:bg-[#6B8A67] transition-all">
                  Agregar al carrito
                </button>

                <div className="mt-6 grid grid-cols-3 gap-4 text-center text-sm">
                  <div>
                    <ShieldCheck size={24} className="text-[#7A9B76] mx-auto mb-1" />
                    <p className="text-[#8A7D6B]">Compra segura</p>
                  </div>
                  <div>
                    <Truck size={24} className="text-[#7A9B76] mx-auto mb-1" />
                    <p className="text-[#8A7D6B]">Envío Península</p>
                  </div>
                  <div>
                    <Leaf size={24} className="text-[#7A9B76] mx-auto mb-1" />
                    <p className="text-[#8A7D6B]">100% Natural</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 left-4 right-4 md:hidden z-40">
        <button className="w-full py-4 bg-[#B8704F] text-white rounded-full shadow-2xl hover:bg-[#A0624A] transition-all">
          Comprar ahora - ${total} MXN
        </button>
      </div>
    </section>
  );
}
