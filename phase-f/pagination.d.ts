export interface CelRiftPaginationElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; page: number; readonly total: number; }
declare global { interface HTMLElementTagNameMap { 'celrift-pagination': CelRiftPaginationElement; } }
