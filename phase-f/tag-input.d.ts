export interface CelRiftTagInputElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; tags: string[]; add(): void; }
declare global { interface HTMLElementTagNameMap { 'celrift-tag-input': CelRiftTagInputElement; } }
