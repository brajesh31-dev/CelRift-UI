export interface CelRiftTextareaElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; disabled: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-textarea': CelRiftTextareaElement; } }
