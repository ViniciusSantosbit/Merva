import { forwardRef } from 'react';

interface MervaCenterHubProps {
  /** Tamanho visual: "lg" no diagrama do desktop, "sm" no celular. */
  size?: 'lg' | 'sm';
}

/**
 * Hub central com a logo da MERVA. O brilho reage à variável CSS `--glow` (0 a 1),
 * atualizada pelos pulsos que chegam pelas trilhas.
 */
export const MervaCenterHub = forwardRef<HTMLDivElement, MervaCenterHubProps>(
  function MervaCenterHub({ size = 'lg' }, ref) {
    const box = size === 'lg' ? 'size-44' : 'size-28';
    const logo = size === 'lg' ? 'w-24' : 'w-16';
    return (
      <div
        ref={ref}
        role="img"
        aria-label="MERVA"
        className={`flow-hub relative flex ${box} items-center justify-center rounded-3xl border border-white/15 bg-surface`}
      >
        <span
          aria-hidden="true"
          className="flow-hub-aura pointer-events-none absolute -inset-6 rounded-full"
        />
        <img
          src="/brand/merva-simbolo.svg"
          alt=""
          width={928}
          height={590}
          className={`relative ${logo} h-auto`}
        />
      </div>
    );
  },
);
