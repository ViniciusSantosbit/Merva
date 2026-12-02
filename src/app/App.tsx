import { Navbar } from '@/components/common/Navbar/Navbar';
import { placeholderSections } from '@/content/placeholders';
import { navLinks } from '@/content/navigation';
import { site } from '@/content/site';

export function App() {
  return (
    <>
      <Navbar />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {/* [PENDENTE: Hero — Etapa B] */}
        <section id="inicio" className="flex min-h-svh items-center justify-center px-4">
          <h1 className="font-display text-5xl font-extrabold">{site.name}</h1>
        </section>
        {navLinks
          .filter((link) => link.id in placeholderSections)
          .map((link) => (
            <section
              key={link.id}
              id={link.id}
              className="flex min-h-svh items-center justify-center border-t border-line px-4"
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
