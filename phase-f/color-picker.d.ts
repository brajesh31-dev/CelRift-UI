export interface CelRiftColorPickerElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; disabled: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-color-picker': CelRiftColorPickerElement; } }
