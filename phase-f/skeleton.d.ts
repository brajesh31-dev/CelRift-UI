export interface CelRiftSkeletonElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-skeleton': CelRiftSkeletonElement; } }
