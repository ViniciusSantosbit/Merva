export interface NavLink {
  /** id da seção de destino (sem #) */
  id: string;
  label: string;
}

export interface EmpresaAutorizada {
  nome: string;
  /** Referência ao registro da autorização (documento, e-mail, data). */
  autorizacao: string;
}
