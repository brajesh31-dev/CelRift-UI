export interface CelRiftSidebarElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; open: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-sidebar': CelRiftSidebarElement; } }
