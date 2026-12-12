export interface CelRiftTimelineElement extends HTMLElement { focusControl(options?: FocusOptions): boolean;  }
declare global { interface HTMLElementTagNameMap { 'celrift-timeline': CelRiftTimelineElement; } }
