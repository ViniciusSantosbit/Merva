import { contatos } from '@/content/contatos';

/** Abre a janela de escrita do Gmail já com destinatário, assunto e mensagem prontos. */
export function buildDiagnosticoMailto(): string {
  const { email, assunto, corpo } = contatos.diagnostico;
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: email, su: assunto, body: corpo });
  return `https://mail.google.com/mail/?${params.toString().replace(/\+/g, '%20')}`;
}

/** Atributos de todo link de e-mail do site: abre o Gmail em outra aba. */
export const emailLinkProps = {
  href: buildDiagnosticoMailto(),
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
