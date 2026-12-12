export interface CelRiftAlertElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; show(): void; }
declare global { interface HTMLElementTagNameMap { 'celrift-alert': CelRiftAlertElement; } }
