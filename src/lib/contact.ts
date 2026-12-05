import type { MouseEvent } from 'react';
import { contatos } from '@/content/contatos';

/** Abre a janela de escrita do Gmail (web) com destinatário, assunto e mensagem prontos. */
export function buildDiagnosticoMailto(): string {
  const { email, assunto, corpo } = contatos.diagnostico;
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: email, su: assunto, body: corpo });
  return `https://mail.google.com/mail/?${params.toString().replace(/\+/g, '%20')}`;
}

/** Link mailto com a mesma mensagem: no celular abre o app de e-mail padrão (Gmail, para quem usa). */
export function buildMailtoUrl(): string {
  const { email, assunto, corpo } = contatos.diagnostico;
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
}

function isMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const iPadOs = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod/i.test(ua) || iPadOs;
}

/** No celular troca a aba do Gmail web pelo app de e-mail; no computador mantém o link normal. */
export function handleEmailClick(event: MouseEvent<HTMLElement>): void {
  if (!isMobileDevice()) return;
  event.preventDefault();
  window.location.href = buildMailtoUrl();
}

/** Atributos de todo link de e-mail do site. */
export const emailLinkProps = {
  href: buildDiagnosticoMailto(),
  target: '_blank',
  rel: 'noopener noreferrer',
  onClick: handleEmailClick,
} as const;
