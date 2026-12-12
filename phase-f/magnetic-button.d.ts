export interface CelRiftMagneticButtonElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; disabled: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-magnetic-button': CelRiftMagneticButtonElement; } }
