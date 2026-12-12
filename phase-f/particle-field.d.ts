export interface CelRiftParticleFieldElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; playing: boolean; }
declare global { interface HTMLElementTagNameMap { 'celrift-particle-field': CelRiftParticleFieldElement; } }
