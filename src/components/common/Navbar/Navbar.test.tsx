import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Navbar } from '@/components/common/Navbar/Navbar';
import { getNavLinks, navigationText as t } from '@/content/navigation';
import { buildDiagnosticoMailto } from '@/lib/contact';

function openMenu() {
  const button = screen.getByRole('button', { name: t.menuOpen });
  fireEvent.click(button);
  return button;
}

describe('Navbar', () => {
  it('mostra os links na ordem e com âncoras corretas', () => {
    render(<Navbar />);
    const nav = screen.getByRole('navigation', { name: t.navLabel });
    const links = within(nav).getAllByRole('link');
    expect(links.map((a) => a.textContent)).toEqual([
      'Início',
      'Soluções',
      'Como funciona',
      'Planos',
      'Time',
      'FAQ',
    ]);
    expect(links[2]?.getAttribute('href')).toBe('#como-funciona');
  });

  it('CTA abre o mailto de diagnóstico', () => {
    render(<Navbar />);
    const cta = screen.getByRole('link', { name: t.cta });
    expect(cta.getAttribute('href')).toBe(buildDiagnosticoMailto());
    expect(cta.getAttribute('href')).toMatch(/^mailto:/);
  });

  it('primeiro link é "Pular para o conteúdo"', () => {
    render(<Navbar />);
    const first = screen.getAllByRole('link')[0];
    expect(first?.textContent).toBe(t.skipLink);
    expect(first?.getAttribute('href')).toBe('#conteudo');
  });

  it('abre e fecha o menu mobile pelo botão', () => {
    render(<Navbar />);
    const button = openMenu();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-controls')).toBe('menu-mobile');
    expect(document.getElementById('menu-mobile')).not.toBeNull();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.click(button);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('menu-mobile')).toBeNull();
    expect(document.body.style.overflow).toBe('');
  });

  it('Esc fecha o menu e devolve o foco ao botão', () => {
    render(<Navbar />);
    const button = openMenu();
    expect(document.activeElement?.textContent).toBe('Início');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.getElementById('menu-mobile')).toBeNull();
    expect(document.activeElement).toBe(button);
  });

  it('clicar num link fecha o menu', () => {
    render(<Navbar />);
    openMenu();
    const panel = document.getElementById('menu-mobile');
    if (!panel) throw new Error('painel não abriu');
    fireEvent.click(within(panel).getByRole('link', { name: 'FAQ' }));
    expect(document.getElementById('menu-mobile')).toBeNull();
  });
});

describe('getNavLinks', () => {
  it('oculta "Experiência" sem empresas autorizadas', () => {
    expect(getNavLinks([]).map((l) => l.id)).not.toContain('experiencia');
  });

  it('mostra "Experiência" com empresa autorizada', () => {
    const links = getNavLinks([{ nome: 'Empresa Exemplo', autorizacao: 'teste' }]);
    expect(links.map((l) => l.id)).toContain('experiencia');
  });
});
