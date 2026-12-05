import { Mail } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { ComingSoonButton } from '@/components/common/ComingSoonButton/ComingSoonButton';
import { contatos } from '@/content/contatos';
import { emailLinkProps } from '@/lib/contact';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02C2.62 6.86 6.86 2.63 12.06 2.63a9.36 9.36 0 0 1 9.42 9.42c0 5.2-4.23 9.45-9.43 9.45m8.03-17.47A11.25 11.25 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.3 11.3 0 0 0 5.42 1.38h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export interface SocialItem {
  key: string;
  label: string;
  icon: ReactNode;
  /** Link externo. Sem href, o item mostra o aviso "Em breve" ao ser clicado. */
  href?: string;
  external?: boolean;
  comingSoon?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}

export const socialItems: SocialItem[] = [
  {
    key: 'whatsapp',
    label: contatos.redes.whatsapp.label,
    icon: <WhatsAppIcon />,
    comingSoon: contatos.redes.whatsapp.emBreve,
  },
  { key: 'instagram', ...contatos.redes.instagram, icon: <InstagramIcon />, external: true },
  {
    key: 'email',
    label: contatos.redes.email.label,
    href: emailLinkProps.href,
    onClick: emailLinkProps.onClick,
    icon: <Mail size={20} aria-hidden="true" />,
    external: true,
  },
];

/** Ícone de rede: link para fora ou botão com aviso "Em breve". */
export function SocialIconLink({ item, className }: { item: SocialItem; className: string }) {
  if (item.comingSoon || !item.href) {
    return (
      <ComingSoonButton label={item.label} message={item.comingSoon ?? ''} className={className}>
        {item.icon}
      </ComingSoonButton>
    );
  }
  return (
    <a
      href={item.href}
      aria-label={item.label}
      title={item.label}
      onClick={item.onClick}
      {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
    >
      {item.icon}
    </a>
  );
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {socialItems.map((item) => (
        <li key={item.key}>
          <SocialIconLink
            item={item}
            className="inline-flex min-h-11 items-center justify-center rounded-sm text-muted transition-colors hover:text-white"
          />
        </li>
      ))}
    </ul>
  );
}
