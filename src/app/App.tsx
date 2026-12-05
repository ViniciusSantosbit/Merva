import { Navbar } from '@/components/common/Navbar/Navbar';
import { ComoFunciona } from '@/sections/ComoFunciona/ComoFunciona';
import { Faq } from '@/sections/Faq/Faq';
import { Footer } from '@/sections/Footer/Footer';
import { Hero } from '@/sections/Hero/Hero';
import { Planos } from '@/sections/Planos/Planos';
import { Solucoes } from '@/sections/Solucoes/Solucoes';
import { Time } from '@/sections/Time/Time';

export function App() {
  return (
    <>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Solucoes />
        <ComoFunciona />
        <Planos />
        <Time />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
