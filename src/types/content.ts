export interface NavLink {
  /** id da seção de destino (sem #) */
  id: string;
  label: string;
  /** Nome do ícone do menu (ver RevolvingGlareNavbar). */
  icon: import('@/components/ui/RevolvingGlareNavbar/RevolvingGlareNavbar').RevolvingGlareIconName;
}

export interface EmpresaAutorizada {
  id: string;
  nome: string;
  /** Referência ao registro da autorização (documento, e-mail, data). */
  autorizacao: string;
  /** Área de atuação mostrada no selo do card (ex.: Jurídico). */
  area: string;
  /** Linha menor, em cinza, abaixo do nome (opcional). */
  subtitulo?: string;
  logoUrl: string;
  /** Largura da logo em % do card (desconta a margem transparente do arquivo). */
  logoEscala: number;
  logoLargura: number;
  logoAltura: number;
  textoAlternativo: string;
}

export interface MembroEquipe {
  id: string;
  nome: string;
  cargo: string;
  descricao: string;
  /** Caminho em /equipe/ ou null enquanto a foto não existir. */
  fotoUrl: string | null;
  textoAlternativo: string;
  posicaoFoto: string;
  ordem: number;
  /** Rascunhos só aparecem no servidor de desenvolvimento. */
  status: 'publicado' | 'rascunho';
}
