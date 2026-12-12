export interface CelRiftAnimatedTextElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; replay(): void; }
declare global { interface HTMLElementTagNameMap { 'celrift-animated-text': CelRiftAnimatedTextElement; } }
