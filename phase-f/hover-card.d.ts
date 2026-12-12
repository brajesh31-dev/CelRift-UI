export interface CelRiftHoverCardElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; open: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-hover-card': CelRiftHoverCardElement; } }
