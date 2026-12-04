import type { ComponentType } from 'react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import './solucoes.css';

/**
 * Card com duas faces (lógica do "reading-morph-card"), sem bibliotecas.
 *
 * Em repouso: o quadro verde ocupa o card inteiro com o ícone grande no centro,
 * título e "Ver detalhes" no topo. No hover/foco/toque: o quadro recolhe para
 * um painel arredondado, o título desce para baixo dele, o texto "Com a MERVA"
 * aparece e o botão vira um botão lima sólido. As duas faces são medidas em
 * layouts fantasmas e cada camada viaja entre elas com uma mola criticamente
 * amortecida (sem quique, reversível no meio do caminho).
 * Com prefers-reduced-motion a troca é instantânea.
 */

interface SolucaoMorphCardProps {
  id: string;
  title: string;
  /** Linha sob o título: como é hoje, no manual. */
  manual: string;
  manualLabel: string;
  /** Texto que aparece na face aberta. */
  merva: string;
  mervaLabel: string;
  moreLabel: string;
  badge?: string;
  /** Foto de fundo do quadro, escurecida por um filtro. */
  image?: string;
  Icon: ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;
  onOpenDetails: () => void;
}

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  W: number;
  H: number;
  frame: [Box, Box];
  title: [Box, Box];
  sub: [Box, Box];
  btn: [Box, Box];
  body: Box;
  badgeH: number;
};

const R_OUT = 20;
const R_IN = 14;
const OMEGA = 10;
/** Título renderizado no tamanho aberto e reduzido por transform (sem refazer o texto a cada quadro). */
const TITLE_REST = 18;
const TITLE_OPEN = 21;
/** Ícone: altura relativa ao quadro e posição vertical do centro. */
const ICON_H = 0.4;
const ICON_Y = 0.56;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
function seg(x: number, a: number, b: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
/** Um passo exato de mola criticamente amortecida. */
function springStep(x: number, v: number, target: number, omega: number, dt: number) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e] as const;
}
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
const at = (p: [Box, Box], k: number): Box => ({
  x: lerp(p[0].x, p[1].x, k),
  y: lerp(p[0].y, p[1].y, k),
  w: lerp(p[0].w, p[1].w, k),
  h: lerp(p[0].h, p[1].h, k),
});
const place = (el: HTMLElement, b: Box) => {
  el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
};

export function SolucaoMorphCard({
  id,
  title,
  manual,
  manualLabel,
  merva,
  mervaLabel,
  moreLabel,
  badge,
  image,
  Icon,
  onOpenDetails,
}: SolucaoMorphCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const ghostA = useRef<HTMLDivElement>(null);
  const ghostB = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const glassRef = useRef<HTMLSpanElement>(null);
  const solidRef = useRef<HTMLSpanElement>(null);
  const labelLRef = useRef<HTMLSpanElement>(null);
  const labelDRef = useRef<HTMLSpanElement>(null);
  const geo = useRef<Geo | null>(null);
  const anim = useRef({ m: 0, mv: 0, raf: 0, last: 0, reduced: false });
  const target = useRef(0);

  const [hovered, setHovered] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const [tapped, setTapped] = useState(false);
  const isOpen = hovered || focusOpen || tapped;
  const titleId = `solucao-${id}-title`;

  const draw = useCallback(() => {
    const g = geo.current;
    if (!g) return;
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    // O quadro tem sempre o tamanho do card e é recortado por clip-path: só composição, sem layout.
    const frame = frameRef.current;
    if (frame) {
      const rad = lerp(R_OUT + 1, R_IN, mf);
      frame.style.clipPath = `inset(${f.y}px ${g.W - f.x - f.w}px ${g.H - f.y - f.h}px ${f.x}px round ${rad}px)`;
    }
    const icon = iconRef.current;
    if (icon) {
      const base = g.H * ICON_H;
      const k = f.h / g.H;
      const cx = f.x + f.w / 2;
      const cy = f.y + f.h * ICON_Y;
      icon.style.transform = `translate3d(${cx - (base * k) / 2}px,${cy - (base * k) / 2}px,0) scale(${k})`;
    }
    if (badgeRef.current) {
      badgeRef.current.style.transform = `translate3d(${f.x + 12}px,${f.y + f.h - 12 - g.badgeH}px,0)`;
    }
    if (scrimRef.current) scrimRef.current.style.opacity = String(1 - seg(m, 0, 0.5));

    const t = at(g.title, mt);
    if (titleRef.current) {
      const k = lerp(TITLE_REST, TITLE_OPEN, mt) / TITLE_OPEN;
      titleRef.current.style.transform = `translate3d(${t.x}px,${t.y}px,0) scale(${k})`;
      titleRef.current.style.width = `${(t.w + 1) / k}px`;
    }
    const s = at(g.sub, mt);
    if (subRef.current) {
      place(subRef.current, s);
      subRef.current.style.width = `${s.w + 1}px`;
    }

    const b = at(g.btn, mb);
    const cut = Math.min(Math.max(fb - b.y, 0), b.h);
    if (btnRef.current) {
      place(btnRef.current, b);
      btnRef.current.style.width = `${b.w}px`;
      btnRef.current.style.height = `${b.h}px`;
    }
    const top = `inset(0 0 ${b.h - cut}px 0)`;
    const bottom = `inset(${cut}px 0 0 0)`;
    if (glassRef.current) glassRef.current.style.clipPath = top;
    if (labelLRef.current) labelLRef.current.style.clipPath = top;
    if (solidRef.current) solidRef.current.style.clipPath = bottom;
    if (labelDRef.current) labelDRef.current.style.clipPath = bottom;

    const body = seg(m, 0.8, 1);
    if (bodyRef.current) {
      bodyRef.current.style.transform = `translate3d(${g.body.x}px,${g.body.y + (1 - body) * 8}px,0)`;
      bodyRef.current.style.width = `${g.body.w}px`;
      bodyRef.current.style.opacity = String(body);
      bodyRef.current.style.visibility = body > 0.01 ? 'visible' : 'hidden';
    }
  }, []);

  const measure = useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;
    const cr = card.getBoundingClientRect();
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
    };
    geo.current = {
      W: cr.width,
      H: cr.height,
      badgeH: badgeRef.current?.offsetHeight ?? 0,
      // Em repouso o quadro passa 1px da borda, para a cor do card não aparecer no canto.
      frame: [
        { x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 },
        r(B.querySelector('.smc-gframe')),
      ],
      title: [r(A.querySelector('.smc-t')), r(B.querySelector('.smc-t'))],
      sub: [r(A.querySelector('.smc-sub')), r(B.querySelector('.smc-sub'))],
      btn: [r(A.querySelector('.smc-gbtn')), r(B.querySelector('.smc-gbtn'))],
      body: r(B.querySelector('.smc-body')),
    };
    draw();
  }, [draw]);

  const kick = useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now: number) => {
      // A mola é exata para qualquer dt: um quadro perdido não deixa a animação em câmera lenta.
      const dt = st.last ? Math.min((now - st.last) / 1000, 0.1) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg;
        st.mv = 0;
      } else {
        const [x, v] = springStep(st.m, st.mv, tg, OMEGA, dt);
        st.m = x;
        st.mv = v;
      }
      const settled = Math.abs(st.m - tg) < 5e-4 && Math.abs(st.mv) < 5e-3;
      if (settled) {
        st.m = tg;
        st.mv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  useEffect(() => {
    target.current = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  useLayoutEffect(() => {
    const st = anim.current;
    const mq =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onMq = () => {
      st.reduced = Boolean(mq?.matches);
    };
    onMq();
    mq?.addEventListener('change', onMq);
    measure();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measure());
      if (cardRef.current) ro.observe(cardRef.current);
      for (const gh of [ghostA.current, ghostB.current]) {
        gh?.querySelectorAll('.smc-t,.smc-sub,.smc-gbtn,.smc-body,.smc-gframe').forEach((el) =>
          ro?.observe(el),
        );
      }
    }
    let alive = true;
    void document.fonts?.ready.then(() => {
      if (alive) measure();
    });
    return () => {
      alive = false;
      ro?.disconnect();
      mq?.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure]);

  // Toque fora fecha o card aberto por toque.
  useEffect(() => {
    if (!tapped) return;
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) setTapped(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [tapped]);

  const badgeEl = badge ? (
    <span ref={badgeRef} className="smc-badge">
      {badge}
    </span>
  ) : null;

  return (
    <article
      ref={cardRef}
      className="smc-card"
      aria-labelledby={titleId}
      data-open={isOpen}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'mouse') return;
        if ((e.target as Element).closest('button')) return;
        setTapped((v) => !v);
      }}
      onFocus={() => setFocusOpen(true)}
      onBlur={(e) => {
        if (!cardRef.current?.contains(e.relatedTarget as Node)) setFocusOpen(false);
      }}
    >
      {/* Faces fantasmas: medidas para o morph, nunca exibidas. */}
      <div ref={ghostA} className="smc-ghost smc-ghost-a" aria-hidden="true">
        <div className="smc-head">
          <div className="smc-headtxt">
            <span className="smc-t" style={{ fontSize: 18 }}>
              {title}
            </span>
            <span className="smc-sub">{manual}</span>
          </div>
        </div>
        <div className="smc-restfoot">
          <span className="smc-gbtn">{moreLabel}</span>
        </div>
      </div>
      <div ref={ghostB} className="smc-ghost smc-ghost-b" aria-hidden="true">
        <div className="smc-gframe" />
        <div className="smc-gtext">
          <span className="smc-t" style={{ fontSize: 21 }}>
            {title}
          </span>
          <span className="smc-sub">{manual}</span>
          <div className="smc-foot">
            <div className="smc-body">
              <span className="smc-label">{mervaLabel}</span>
              <span className="smc-merva">{merva}</span>
            </div>
            <span className="smc-gbtn">{moreLabel}</span>
          </div>
        </div>
      </div>

      {/* Camadas vivas. */}
      <div ref={frameRef} className="smc-frame" aria-hidden="true">
        {image && (
          <img
            src={image}
            alt=""
            width={800}
            height={533}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="smc-photo"
          />
        )}
        <div className="smc-shade" />
        <div ref={iconRef} className="smc-icon">
          <Icon size={160} strokeWidth={1.25} aria-hidden={true} />
        </div>
        <div ref={scrimRef} className="smc-scrim" />
        {badgeEl}
      </div>

      <h3 ref={titleRef} id={titleId} className="smc-live smc-t smc-live-title">
        {title}
      </h3>
      <p ref={subRef} className="smc-live smc-sub">
        <span className="sr-only">{manualLabel}: </span>
        {manual}
      </p>
      <div ref={bodyRef} className="smc-live smc-body" style={{ opacity: 0, visibility: 'hidden' }}>
        <span className="smc-label">{mervaLabel}</span>
        <span className="smc-merva">{merva}</span>
      </div>
      <button
        ref={btnRef}
        type="button"
        className="smc-btn"
        aria-haspopup="dialog"
        onClick={onOpenDetails}
        onPointerUp={(e) => e.stopPropagation()}
      >
        <span ref={glassRef} className="smc-glass" />
        <span ref={solidRef} className="smc-solid" />
        <span ref={labelLRef} className="smc-bl smc-bl-l">
          {moreLabel}
        </span>
        <span ref={labelDRef} className="smc-bl smc-bl-d" aria-hidden="true">
          {moreLabel}
        </span>
      </button>
    </article>
  );
}
