export interface CelRiftAnimatedCarouselElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; items: string[]; index: number; }
declare global { interface HTMLElementTagNameMap { 'celrift-animated-carousel': CelRiftAnimatedCarouselElement; } }
