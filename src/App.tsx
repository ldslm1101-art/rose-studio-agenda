import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Catalogo from '@/components/sections/Catalogo';
import Sobre from '@/components/sections/Sobre';
import Reviews from '@/components/sections/Reviews';
import PreguntasFrecuentes from '@/components/sections/PreguntasFrecuentes';
import Contacto from '@/components/sections/Contacto';

export default function App() {
  return (
    <div className="flex flex-col text-ink">
      <Header />
      <main className="flex-grow">
        <Hero />
        <div className="border-t border-border/40 mx-auto w-[560px] my-[clamp(1rem,2vw,1.25rem)] opacity-60" />
        <Catalogo />
        <Sobre />
        <div className="border-t border-border/40 mx-auto w-[560px] my-[clamp(1rem,2vw,1.25rem)] opacity-60" />
        <Reviews />
        <div className="border-t border-border/40 mx-auto w-[560px] my-[clamp(1rem,2vw,1.25rem)] opacity-60" />
        <PreguntasFrecuentes />
        <div className="border-t border-border/40 mx-auto w-[560px] my-[clamp(1rem,2vw,1.25rem)] opacity-60" />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}
