export interface CelRiftNavigationMenuElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; }
declare global { interface HTMLElementTagNameMap { 'celrift-navigation-menu': CelRiftNavigationMenuElement; } }
