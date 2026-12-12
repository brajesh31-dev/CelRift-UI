export interface CelRiftSpinnerElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-spinner': CelRiftSpinnerElement; } }
