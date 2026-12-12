export interface CelRiftDatePickerElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; value: string; disabled: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-date-picker': CelRiftDatePickerElement; } }
