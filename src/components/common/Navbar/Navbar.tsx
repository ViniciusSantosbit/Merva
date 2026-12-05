import { Menu, X } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RevolvingGlareNavbar } from '@/components/ui/RevolvingGlareNavbar/RevolvingGlareNavbar';
import { navigationText as t, navLinks } from '@/content/navigation';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { buildDiagnosticoMailto } from '@/lib/contact';

const ICON_SIZE = 16;
const MENU_ID = 'menu-mobile';
const sectionIds = navLinks.map((link) => link.id);

const ctaClass =
  'min-h-11 items-center justify-center rounded-full border border-lime px-5 text-sm font-medium text-white transition-colors hover:bg-lime hover:text-bg';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mailto = buildDiagnosticoMailto();

  // Logo flutuante (desktop): sai do lado do nome e entra na pílula ao rolar.
  const docked = useScrolled(24);
  const headerRef = useRef<HTMLElement>(null);
  const homeLogoRef = useRef<HTMLImageElement>(null);
  const [logoTransform, setLogoTransform] = useState<string | null>(null);

  const placeLogo = useCallback(() => {
    const header = headerRef.current;
    const home = homeLogoRef.current;
    const target = docked
      ? header?.querySelector<HTMLElement>(`[data-rgn-icon="${sectionIds[0]}"]`)
      : home;
    if (!header || !target || !home || home.offsetHeight === 0) return;
    const origin = header.getBoundingClientRect();
    const rect = target.getBoundingClientRect();
    // Docado: logo com a altura de um ícone, centrado sobre o ícone.
    const scale = docked ? ICON_SIZE / home.offsetHeight : 1;
    const x = rect.left + (rect.width - home.offsetWidth * scale) / 2 - origin.left;
    const y = rect.top + (rect.height - home.offsetHeight * scale) / 2 - origin.top;
    setLogoTransform(`translate(${x}px, ${y}px) scale(${scale})`);
  }, [docked]);

  useLayoutEffect(() => {
    placeLogo();
    window.addEventListener('resize', placeLogo);
    const slot = headerRef.current?.querySelector('nav');
    const ro =
      typeof ResizeObserver === 'undefined' || !slot ? null : new ResizeObserver(placeLogo);
    if (slot) ro?.observe(slot);
    return () => {
      window.removeEventListener('resize', placeLogo);
      ro?.disconnect();
    };
  }, [placeLogo]);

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

  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-2 left-2 z-[60] -translate-y-20 rounded-full bg-lime px-4 py-2 text-sm font-medium text-bg focus:translate-y-0"
      >
        {t.skipLink}
      </a>

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 lg:border-transparent lg:bg-transparent ${docked || open ? 'border-line bg-bg/95' : 'border-transparent bg-transparent'}`}
      >
        {/* Logo que viaja entre o topo e a pílula (só desktop). */}
        <a
          href="#inicio"
          aria-hidden="true"
          tabIndex={-1}
          className={`nav-logo-float absolute top-0 left-0 z-10 hidden origin-top-left lg:block ${logoTransform ? '' : 'invisible'}`}
          style={logoTransform ? { transform: logoTransform } : undefined}
        >
          <img
            src="/brand/merva-simbolo.svg"
            alt=""
            width={56}
            height={36}
            className={`nav-logo-img h-11 w-auto ${docked ? 'nav-logo-white' : ''}`}
          />
        </a>
        <div className="container-site grid h-(--spacing-nav) grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#inicio"
            className="inline-flex min-h-11 items-center gap-3 justify-self-start pl-2 lg:gap-3.5 lg:pl-6"
          >
            <img
              ref={homeLogoRef}
              src="/brand/merva-simbolo.svg"
              alt=""
              width={56}
              height={36}
              className="h-8 w-auto lg:invisible lg:h-11"
            />
            <span
              className={`nav-logo-text ${docked ? 'lg:-translate-x-3 lg:opacity-0' : ''} font-logo text-[24px] leading-none font-bold lowercase tracking-[0.04em] text-white lg:text-[28px]`}
            >
              {t.logoText}
            </span>
            <span className="sr-only">{t.logoAlt}</span>
          </a>

          <nav aria-label={t.navLabel} className="hidden lg:block">
            <RevolvingGlareNavbar
              items={navLinks.map((link) => ({ ...link, href: `#${link.id}` }))}
              activeId={active}
              creditText={null}
              tone="dark"
              hiddenIconIds={docked ? [sectionIds[0] ?? ''] : []}
            />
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
