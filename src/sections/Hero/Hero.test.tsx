import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { hero } from '@/content/hero';
import { buildDiagnosticoMailto } from '@/lib/contact';
import { Hero } from '@/sections/Hero/Hero';

describe('Hero', () => {
  it('mostra o título completo no h1', () => {
    render(<Hero />);
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Tecnologia que impulsiona sua contabilidade.',
    );
  });

  it('mostra o subtítulo', () => {
    render(<Hero />);
    expect(screen.getByText(hero.subtitle)).toBeDefined();
  });

  it('CTA principal abre o mailto de diagnóstico', () => {
    render(<Hero />);
    const cta = screen.getByRole('link', { name: hero.primaryCta });
    expect(cta.getAttribute('href')).toBe(buildDiagnosticoMailto());
  });

  it('CTA secundário leva a #como-funciona', () => {
    render(<Hero />);
    const link = screen.getByRole('link', { name: hero.secondaryCta.label });
    expect(link.getAttribute('href')).toBe('#como-funciona');
  });

  it('o visual 3D é decorativo', () => {
    const { container } = render(<Hero />);
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });
});
