/** Itens e textos padrão do RevolvingGlareNavbar (demonstração). */
export const revolvingGlareNavbarDefaults = {
  items: [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'explore', label: 'Explore', icon: 'compass' },
    { id: 'flights', label: 'Flights', icon: 'plane' },
    { id: 'weather', label: 'Weather', icon: 'cloud' },
    { id: 'profile', label: 'Profile', icon: 'user' },
  ],
  defaultActiveId: 'explore',
  creditText: 'by guglielmogattolin.it',
  ariaLabel: 'Navegação principal',
} as const;
