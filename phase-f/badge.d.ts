export interface CelRiftBadgeElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-badge': CelRiftBadgeElement; } }
