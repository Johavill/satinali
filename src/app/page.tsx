import { Header } from './components/Header';
import { HeroVideo } from './components/HeroVideo';
import { BentoSection } from './components/BentoSection';
import { TechnologySection } from './components/TechnologySection';
import { ProductCarousel } from './components/ProductCarousel';
import { LifestyleSection } from './components/LifestyleSection';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroVideo />
      <BentoSection />
      <TechnologySection />
      <ProductCarousel />
      <LifestyleSection />
      <Footer />
    </main>
  );
}
