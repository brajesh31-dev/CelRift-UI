export interface CelRiftRangeSliderElement extends HTMLElement { focusControl(options?: FocusOptions): boolean; low: number; high: number; }
declare global { interface HTMLElementTagNameMap { 'celrift-range-slider': CelRiftRangeSliderElement; } }
