export interface CelRiftBottomNavigationElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; }
declare global { interface HTMLElementTagNameMap { 'celrift-bottom-navigation': CelRiftBottomNavigationElement; } }
