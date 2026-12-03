import {
  BriefcaseBusiness,
  CircleHelp,
  Cloud,
  Compass,
  Home,
  Layers,
  Plane,
  User,
  Users,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { revolvingGlareNavbarDefaults as defaults } from '@/content/revolvingGlareNavbar';

const ICONS = {
  home: Home,
  compass: Compass,
  plane: Plane,
  cloud: Cloud,
  user: User,
  layers: Layers,
  workflow: Workflow,
  briefcase: BriefcaseBusiness,
  users: Users,
  help: CircleHelp,
} as const;
export type RevolvingGlareIconName = keyof typeof ICONS;

export interface RevolvingGlareNavItem {
  id: string;
  label: string;
  /** Nome de um ícone embutido ou um componente lucide-react. */
  icon: RevolvingGlareIconName | LucideIcon;
  /** Com `href`, o item vira link (navegação de página) em vez de aba. */
  href?: string;
}

export interface RevolvingGlareNavbarProps {
  items?: readonly RevolvingGlareNavItem[];
  /** Modo controlado. */
  activeId?: string | null;
  /** Modo não controlado. */
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  /** Texto discreto abaixo da barra; `null` oculta. */
  creditText?: string | null;
  /** `light` (padrão) ou `dark` para fundos escuros. */
  tone?: 'light' | 'dark';
  /** Conteúdo opcional no início da pílula (ex.: espaço para o logo). */
  leading?: ReactNode;
  /** Ids cujo ícone fica invisível (mantém o espaço), ex.: logo ocupando o lugar. */
  hiddenIconIds?: readonly string[];
  ariaLabel?: string;
}

const TONES = {
  light: {
    bar: 'border-black/10 bg-white/85 shadow-black/5',
    indicator: 'bg-zinc-900 shadow-black/20',
    idle: 'text-zinc-700 hover:bg-black/5 hover:text-zinc-950',
    focus: 'focus-visible:ring-zinc-900',
  },
  dark: {
    bar: 'border-white/10 bg-zinc-950/70 shadow-black/40',
    indicator: 'bg-white/12 shadow-black/40',
    idle: 'text-zinc-400 hover:bg-white/5 hover:text-white',
    focus: 'focus-visible:ring-lime focus-visible:ring-offset-zinc-950',
  },
} as const;

interface Indicator {
  left: number;
  width: number;
}

/**
 * Barra flutuante em pílula com indicador ativo deslizante e brilho especular
 * que acompanha o mouse (ou gira devagar quando o mouse não está sobre ela).
 * Só CSS — sem bibliotecas de animação.
 */
export function RevolvingGlareNavbar({
  items = defaults.items,
  activeId,
  defaultActiveId = defaults.defaultActiveId,
  onSelect,
  className = '',
  creditText = defaults.creditText,
  ariaLabel = defaults.ariaLabel,
  tone = 'light',
  leading,
  hiddenIconIds = [],
}: RevolvingGlareNavbarProps) {
  const c = TONES[tone];
  const [internalId, setInternalId] = useState(defaultActiveId);
  const currentId = activeId === undefined ? internalId : activeId;

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef(new Map<string, HTMLElement>());
  const asLinks = items.some((item) => item.href !== undefined);
  const [indicator, setIndicator] = useState<Indicator | null>(null);
  const [glareAngle, setGlareAngle] = useState<number | null>(null);

  const measure = useCallback(() => {
    const el = currentId ? tabRefs.current.get(currentId) : undefined;
    setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [currentId]);

  useLayoutEffect(() => {
    measure();
    if (typeof ResizeObserver === 'undefined' || !listRef.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [measure]);

  const select = (id: string) => {
    if (activeId === undefined) setInternalId(id);
    onSelect?.(id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (asLinks) return; // links usam Tab normal
    const index = items.findIndex((item) => item.id === currentId);
    const last = items.length - 1;
    const next =
      event.key === 'ArrowRight'
        ? index >= last
          ? 0
          : index + 1
        : event.key === 'ArrowLeft'
          ? index <= 0
            ? last
            : index - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null;
    const target = next === null ? undefined : items[next];
    if (!target) return;
    event.preventDefault();
    select(target.id);
    tabRefs.current.get(target.id)?.focus();
  };

  // Ângulo do brilho = direção do mouse em relação ao centro do indicador ativo.
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = currentId ? tabRefs.current.get(currentId) : undefined;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setGlareAngle((Math.atan2(dy, dx) * 180) / Math.PI + 90);
  };

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        ref={listRef}
        role={asLinks ? undefined : 'tablist'}
        aria-label={asLinks ? undefined : ariaLabel}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlareAngle(null)}
        className={`relative flex max-w-full items-center gap-0.5 rounded-full border p-1 shadow-lg backdrop-blur-md sm:gap-1 ${c.bar}`}
      >
        {leading}
        {indicator && (
          <span
            aria-hidden="true"
            className={`rgn-indicator pointer-events-none absolute top-1 bottom-1 overflow-hidden rounded-full shadow-md transition-[left,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${c.indicator}`}
            style={{ left: indicator.left, width: indicator.width }}
          >
            <span
              className={`rgn-glare absolute inset-[-150%] ${glareAngle === null ? 'rgn-glare-spin' : ''}`}
              style={glareAngle === null ? undefined : { transform: `rotate(${glareAngle}deg)` }}
            />
            <span className="absolute inset-px rounded-full ring-1 ring-white/10 ring-inset" />
          </span>
        )}

        {items.map((item) => {
          const Icon = typeof item.icon === 'string' ? ICONS[item.icon] : item.icon;
          const isActive = item.id === currentId;
          const className = `relative z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${c.focus} sm:px-4 sm:text-sm ${
            isActive ? 'text-white' : c.idle
          }`;
          const ref = (el: HTMLElement | null) => {
            if (el) tabRefs.current.set(item.id, el);
            else tabRefs.current.delete(item.id);
          };
          const content = (
            <>
              <span
                data-rgn-icon={item.id}
                className={`flex shrink-0 transition-opacity duration-300 ${hiddenIconIds.includes(item.id) ? 'opacity-0' : ''}`}
              >
                <Icon aria-hidden="true" size={16} strokeWidth={2} />
              </span>
              <span className="max-[380px]:sr-only">{item.label}</span>
            </>
          );
          if (item.href !== undefined) {
            return (
              <a
                key={item.id}
                ref={ref}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => select(item.id)}
                className={className}
              >
                {content}
              </a>
            );
          }
          return (
            <button
              key={item.id}
              ref={ref}
              type="button"
              role="tab"
              id={`rgn-tab-${item.id}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(item.id)}
              className={className}
            >
              {content}
            </button>
          );
        })}
      </div>

      {creditText && <p className="text-[11px] tracking-wide text-zinc-500">{creditText}</p>}
    </div>
  );
}
