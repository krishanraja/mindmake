export interface HomepageRuntime {
  openNavigation(opener: HTMLElement): void;
  destroy(): void;
}
export function mountHomepageRuntime(root: HTMLElement, options: { onStart: (route: 'home' | 'brain' | 'gtm') => void; onNavigationChange?: (open: boolean) => void }): HomepageRuntime;
