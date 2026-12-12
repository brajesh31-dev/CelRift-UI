export interface CelRiftDataTableElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; rows: string[][]; }
declare global { interface HTMLElementTagNameMap { 'celrift-data-table': CelRiftDataTableElement; } }
