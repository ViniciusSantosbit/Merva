import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { navigationText as t, navLinks } from '@/content/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { buildDiagnosticoMailto } from '@/lib/contact';

const MENU_ID = 'menu-mobile';
const sectionIds = navLinks.map((link) => link.id);

const ctaClass =
  'min-h-11 items-center justify-center rounded-full border border-lime px-5 text-sm font-medium text-white transition-colors hover:bg-lime hover:text-bg';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(24);
  const active = useActiveSection(sectionIds);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mailto = buildDiagnosticoMailto();

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a[href]')?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab' || !panel || !buttonRef.current) return;

      // Foco preso: botão do menu + itens do painel.
      const focusables = [buttonRef.current, ...panel.querySelectorAll<HTMLElement>('a[href]')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeMenu]);

  const solid = scrolled || open;

  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-lime px-4 py-2 text-sm font-medium text-bg focus:translate-y-0"
      >
        {t.skipLink}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          solid ? 'border-line bg-bg/75 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-site grid h-(--spacing-nav) grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center gap-3 justify-self-start lg:gap-3.5"
          >
            <img
              src="/brand/merva-simbolo.svg"
              alt=""
              width={56}
              height={36}
              className="h-7 w-auto lg:h-9"
            />
            <span className="font-display text-[22px] leading-none font-bold tracking-[0.16em] text-white lg:text-[26px]">
              {t.logoText}
            </span>
            <span className="sr-only">{t.logoAlt}</span>
          </a>

          <nav aria-label={t.navLabel} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? 'true' : undefined}
                    className="text-sm text-text/80 transition-colors hover:text-white aria-[current=true]:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-self-end">
            <a href={mailto} className={`${ctaClass} hidden lg:inline-flex`}>
              {t.cta}
            </a>
            <button
              ref={buttonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full text-white lg:hidden"
              aria-expanded={open}
              aria-controls={MENU_ID}
              aria-label={open ? t.menuClose : t.menuOpen}
              onClick={() => (open ? closeMenu(true) : setOpen(true))}
            >
              {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id={MENU_ID}
          ref={panelRef}
          className="fixed inset-0 z-40 overflow-y-auto bg-bg px-4 pt-(--spacing-nav) lg:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMenu(true);
          }}
        >
          <nav aria-label={t.navLabel} className="container-site py-6">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? 'true' : undefined}
                    className="flex min-h-14 items-center border-b border-line font-display text-2xl font-bold text-white aria-[current=true]:text-lime"
                    onClick={() => closeMenu(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={mailto}
              className={`${ctaClass} mt-8 flex w-full`}
              onClick={() => closeMenu(false)}
            >
              {t.cta}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
