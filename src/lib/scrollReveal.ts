/** Revela `[data-reveal]` (sobe 24px e aparece) quando entra na tela. Respeita prefers-reduced-motion. */
export function initializeScrollReveal(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return () => {};

  const animations = new Set<Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const node = entry.target as HTMLElement;
        observer.unobserve(node);
        const delay = Math.min(300, Math.max(0, Number(node.dataset.revealDelay) || 0));
        try {
          const animation = node.animate(
            [
              { opacity: 0, translate: '0 24px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 700, delay, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' },
          );
          animations.add(animation);
          void animation.finished.catch(() => {}).finally(() => animations.delete(animation));
        } catch {
          /* O conteúdo permanece visível se a Web Animations falhar. */
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
  );
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((node) => observer.observe(node));

  return () => {
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
}
