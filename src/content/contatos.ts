export const contatos = {
  diagnostico: {
    email: 'merva.tech2@gmail.com',
    assunto: 'Reunião com a Merva',
    /** Texto pronto do e-mail; os trechos entre colchetes o cliente preenche. */
    corpo: `Olá, equipe da Merva,

Sou sócio na [Nome da Empresa] e entrei em contato pelo site de vocês. Gostaria de agendar uma breve reunião para conhecer suas propostas e conversar sobre possíveis oportunidades de parceria e negócios em conjunto.

Vocês teriam disponibilidade nesta semana ou na próxima para uma conversa rápida de 20 minutos?

Atenciosamente,

[Seu Nome]
[Seu Cargo / Sócio] - [Nome da Empresa]
[Seu Telefone / LinkedIn]`,
  },
  redes: {
    whatsapp: {
      label: 'WhatsApp da MERVA',
      /** Aviso exibido ao clicar, enquanto o número não está disponível. */
      emBreve: 'Em breve',
    },
    instagram: {
      label: 'Instagram da MERVA',
      href: 'https://www.instagram.com/mervadev/',
    },
    email: {
      label: 'E-mail da MERVA',
    },
  },
} as const;
