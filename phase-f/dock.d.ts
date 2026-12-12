export interface CelRiftDockElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; }
declare global { interface HTMLElementTagNameMap { 'celrift-dock': CelRiftDockElement; } }
