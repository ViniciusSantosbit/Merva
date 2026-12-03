import { ArrowRight, Check, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { solucoes } from '@/content/solucoes';
import { buildDiagnosticoMailto } from '@/lib/contact';

type Card = (typeof solucoes.cards)[number];

interface SolucaoModalProps {
  card: Card;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled])';

export function SolucaoModal({ card, onClose }: SolucaoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `solucao-modal-${card.id}`;
  const t = solucoes.modal;

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex overflow-y-auto bg-black/60 p-4 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="modal-panel relative m-auto w-full max-w-2xl rounded-3xl border border-line bg-surface p-6 shadow-[0_30px_100px_-20px_rgb(0_0_0/0.8)] lg:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.closeLabel}
          className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-white"
        >
          <X aria-hidden="true" size={20} />
        </button>

        <h3 id={titleId} className="pr-10 font-display text-2xl font-bold text-white lg:text-3xl">
          {card.title}
        </h3>

        <section className="mt-6">
          <h4 className="text-xs font-semibold tracking-widest text-muted uppercase">
            {t.manualTitle}
          </h4>
          <p className="mt-2 text-base leading-relaxed text-muted">{card.detail.manual}</p>
        </section>

        <section className="mt-6 border-t border-line pt-6">
          <h4 className="text-xs font-semibold tracking-widest text-lime uppercase">
            {t.mervaTitle}
          </h4>
          <ul className="mt-3 space-y-2.5">
            {card.detail.merva.map((item) => (
              <li key={item} className="flex gap-3 text-base text-white">
                <Check aria-hidden="true" size={18} className="mt-1 shrink-0 text-lime" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-6 text-xs leading-relaxed text-muted">{t.note}</p>

        <a
          href={buildDiagnosticoMailto()}
          className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-green-mid to-lime px-6 text-sm font-semibold text-bg"
        >
          {t.cta}
          <ArrowRight
            aria-hidden="true"
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </div>
  );
}
