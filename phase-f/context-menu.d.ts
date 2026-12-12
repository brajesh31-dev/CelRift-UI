export interface CelRiftContextMenuElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; readonly open: boolean; show(): void; close(refocus?: boolean): void; }
declare global { interface HTMLElementTagNameMap { 'celrift-context-menu': CelRiftContextMenuElement; } }
