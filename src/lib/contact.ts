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

type MobileOs = 'android' | 'ios' | null;

function detectMobileOs(): MobileOs {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'android';
  const iPadOs = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/i.test(ua) || iPadOs) return 'ios';
  return null;
}

const FALLBACK_DELAY_MS = 1300;

/** Roda `fallback` se, depois de um tempo, a página continuar à vista (o app não abriu). */
function onAppDidNotOpen(fallback: () => void): void {
  let left = false;
  const markLeft = () => {
    left = true;
  };
  document.addEventListener('visibilitychange', markLeft, { once: true });
  window.addEventListener('pagehide', markLeft, { once: true });
  window.addEventListener('blur', markLeft, { once: true });
  window.setTimeout(() => {
    document.removeEventListener('visibilitychange', markLeft);
    window.removeEventListener('pagehide', markLeft);
    window.removeEventListener('blur', markLeft);
    if (!left && !document.hidden) fallback();
  }, FALLBACK_DELAY_MS);
}

function openGmailAppOnAndroid(): void {
  const { email, assunto, corpo } = contatos.diagnostico;
  const mailto = buildMailtoUrl();
  // Se o app do Gmail não existir, o Chrome abre esta página de apoio, que leva ao e-mail padrão.
  const relay = `${window.location.origin}/email.html?u=${encodeURIComponent(mailto)}`;
  window.location.href =
    `intent:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}` +
    `#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=com.google.android.gm;` +
    `S.browser_fallback_url=${encodeURIComponent(relay)};end`;
}

function openGmailAppOnIos(): void {
  const { email, assunto, corpo } = contatos.diagnostico;
  const url =
    `googlegmail://co?to=${encodeURIComponent(email)}` +
    `&subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  // Iframe oculto: sem o app instalado, o Safari não mostra aviso de erro.
  const frame = document.createElement('iframe');
  frame.style.display = 'none';
  frame.src = url;
  document.body.appendChild(frame);
  window.setTimeout(() => frame.remove(), 2000);
  onAppDidNotOpen(() => {
    window.location.href = buildMailtoUrl();
  });
}

/**
 * Celular: tenta abrir o app do Gmail; se não houver, abre o app de e-mail padrão.
 * Computador: mantém o link normal (Gmail na web, em outra aba).
 */
export function handleEmailClick(event: MouseEvent<HTMLElement>): void {
  const os = detectMobileOs();
  if (!os) return;
  event.preventDefault();
  if (os === 'android') openGmailAppOnAndroid();
  else openGmailAppOnIos();
}

/** Atributos de todo link de e-mail do site. */
export const emailLinkProps = {
  href: buildDiagnosticoMailto(),
  target: '_blank',
  rel: 'noopener noreferrer',
  onClick: handleEmailClick,
} as const;
