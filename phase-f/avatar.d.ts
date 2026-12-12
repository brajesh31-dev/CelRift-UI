export interface CelRiftAvatarElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-avatar': CelRiftAvatarElement; } }
