import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Benefits } from './components/Benefits';
import { Ingredients } from './components/Ingredients';
import { HowToUse } from './components/HowToUse';
import { Testimonials } from './components/Testimonials';
import { Sustainability } from './components/Sustainability';
import { Purchase } from './components/Purchase';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Benefits />
        <Ingredients />
        <HowToUse />
        <Testimonials />
        <Sustainability />
        <Purchase />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}