import { Navbar } from '@/components/common/Navbar/Navbar';
import { navLinks } from '@/content/navigation';
import { placeholderSections } from '@/content/placeholders';
import { ComoFunciona } from '@/sections/ComoFunciona/ComoFunciona';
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
        {navLinks
          .filter((link) => link.id in placeholderSections)
          .map((link) => (
            <section
              key={link.id}
              id={link.id}
              className="flex min-h-svh items-center justify-center px-4"
            >
              <h2 className="font-display text-2xl font-bold text-muted">
                {placeholderSections[link.id as keyof typeof placeholderSections]}
              </h2>
            </section>
          ))}
      </main>
    </>
  );
}
