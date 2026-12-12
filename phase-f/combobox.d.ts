export interface CelRiftComboboxElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; disabled: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-combobox': CelRiftComboboxElement; } }
