export interface CelRiftBreadcrumbElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-breadcrumb': CelRiftBreadcrumbElement; } }
