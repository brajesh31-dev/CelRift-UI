export interface CelRiftMorphingCardElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; expanded: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-morphing-card': CelRiftMorphingCardElement; } }
