export interface CelRiftCardElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-card': CelRiftCardElement; } }
