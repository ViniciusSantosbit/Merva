import { contatos } from '@/content/contatos';

/** Link mailto para o pedido de diagnóstico gratuito. */
export function buildDiagnosticoMailto(): string {
  const { email, assunto } = contatos.diagnostico;
  return `mailto:${email}?subject=${encodeURIComponent(assunto)}`;
}
