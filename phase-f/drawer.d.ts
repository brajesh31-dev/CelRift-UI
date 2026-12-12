export interface CelRiftDrawerElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; readonly open: boolean; show(): void; close(): void; }
declare global { interface HTMLElementTagNameMap { 'celrift-drawer': CelRiftDrawerElement; } }
