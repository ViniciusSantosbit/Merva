import { useEffect, useRef, useState, type ReactNode } from 'react';

const VISIBLE_MS = 2200;

/** Botão que, ao ser clicado, mostra um aviso curto (ex.: "Em breve") sem sair da página. */
export function ComingSoonButton({
  label,
  message,
  className = '',
  children,
}: {
  label: string;
  message: string;
  className?: string;
  children: ReactNode;
}) {
  const [shown, setShown] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const show = () => {
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(false), VISIBLE_MS);
  };

  return (
    <span className="relative inline-flex">
      <button type="button" aria-label={label} title={label} className={className} onClick={show}>
        {children}
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-full bg-lime px-3 py-1 text-xs font-semibold whitespace-nowrap text-bg shadow-lg transition-opacity duration-200 motion-reduce:transition-none ${shown ? 'opacity-100' : 'opacity-0'}`}
      >
        {shown ? message : ''}
      </span>
    </span>
  );
}
