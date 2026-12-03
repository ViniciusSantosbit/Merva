export interface NavLink {
  /** id da seção de destino (sem #) */
  id: string;
  label: string;
  /** Nome do ícone do menu (ver RevolvingGlareNavbar). */
  icon: import('@/components/ui/RevolvingGlareNavbar/RevolvingGlareNavbar').RevolvingGlareIconName;
}

export interface EmpresaAutorizada {
  nome: string;
  /** Referência ao registro da autorização (documento, e-mail, data). */
  autorizacao: string;
}
