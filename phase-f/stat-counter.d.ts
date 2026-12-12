export interface CelRiftStatCounterElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: number; }
declare global { interface HTMLElementTagNameMap { 'celrift-stat-counter': CelRiftStatCounterElement; } }
