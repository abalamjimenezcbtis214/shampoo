import { ImageWithFallback } from './figma/ImageWithFallback';

const ingredients = [
  {
    name: 'Chaya',
    botanicalName: 'Cnidoscolus aconitifolius',
    description: 'Planta sagrada maya rica en nutrientes. Fortalece el cabello desde la raíz y ayuda a equilibrar el cuero cabelludo, promoviendo un crecimiento saludable.',
    image: 'https://images.unsplash.com/photo-1714315237732-deabad30651e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjaGF5YSUyMHBsYW50JTIwbWF5YW4lMjBib3RhbmljYWwlMjBsZWF2ZXN8ZW58MXx8fHwxNzc2NDcyNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'Hoja Santa',
    botanicalName: 'Piper auritum',
    description: 'Aromática y purificante, la Hoja Santa ha sido utilizada tradicionalmente para la limpieza suave. Aporta frescura natural y ayuda a mantener el cabello limpio por más tiempo.',
    image: 'https://images.unsplash.com/photo-1762328542420-2a2f9715a408?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjaGF5YSUyMHBsYW50JTIwbWF5YW4lMjBib3RhbmljYWwlMjBsZWF2ZXN8ZW58MXx8fHwxNzc2NDcyNTAwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    name: 'Mandarina',
    botanicalName: 'Citrus reticulata',
    description: 'Cítrico vibrante que aporta ligereza, luminosidad y un aroma refrescante. Rico en vitaminas que nutren el cabello y le dan un brillo natural.',
    image: 'https://images.unsplash.com/photo-1771179232054-baa95c03954b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtYW5kYXJpbiUyMG9yYW5nZSUyMGNpdHJ1cyUyMGZyZXNofGVufDF8fHx8MTc3NjQ3MjUwMHww&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

export function Ingredients() {
  return (
    <section id="ingredients" className="bg-white py-16 md:py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM3QTlCNzYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl text-[#6B5E4C] mb-4">
            Ingredientes botánicos
          </h3>
          <p className="text-lg text-[#8A7D6B] max-w-2xl mx-auto">
            Descubre el poder de las plantas mayas que nutren tu cabello de forma natural
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {ingredients.map((ingredient, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>

              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <div className="inline-block px-4 py-1 bg-[#7A9B76]/10 rounded-full mb-4">
                  <span className="text-sm text-[#7A9B76]">{ingredient.botanicalName}</span>
                </div>
                <h4 className="text-2xl md:text-3xl text-[#6B5E4C] mb-4">
                  {ingredient.name}
                </h4>
                <p className="text-lg text-[#8A7D6B] leading-relaxed">
                  {ingredient.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
