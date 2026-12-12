export interface CelRiftSpotlightElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-spotlight': CelRiftSpotlightElement; } }
