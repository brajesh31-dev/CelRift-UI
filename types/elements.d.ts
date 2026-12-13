// Selected, documented public component API. Runtime registration is browser-only.
export interface CelRiftComponentElement extends HTMLElement {
  focusControl(options?: FocusOptions): boolean;
}

export type CelRiftAgentState = 'idle' | 'thinking' | 'tool' | 'streaming' | 'done';

export interface CelRiftButtonElement extends CelRiftComponentElement {
  readonly primary: boolean;
  disabled: boolean;
  click(): void;
  done(hold?: number): void;
}

export interface CelRiftToggleElement extends CelRiftComponentElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
  flip(): void;
}

export interface CelRiftSliderElement extends CelRiftComponentElement {
  get value(): string;
  set value(v: string | number);
  readonly valueAsNumber: number;
  disabled: boolean;
}

export interface CelRiftCheckboxElement extends CelRiftComponentElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
}

export interface CelRiftRadioElement extends CelRiftComponentElement {
  value: string;
  disabled: boolean;
}

export interface CelRiftInputElement extends CelRiftComponentElement {
  value: string;
  disabled: boolean;
}

export interface CelRiftTabsElement extends CelRiftComponentElement {
  selected: number;
  readonly value: string | undefined;
  go(i: number, quiet?: boolean): void;
}

export interface CelRiftProgressElement extends CelRiftComponentElement {
  value: number;
  readonly done: boolean;
  set(n: number, instant?: boolean): void;
  reset(): void;
}

export interface CelRiftRatingElement extends CelRiftComponentElement {
  value: number;
  disabled: boolean;
  set(n: number, quiet?: boolean): void;
}

export interface CelRiftToastElement extends CelRiftComponentElement {
  readonly open: boolean;
  show(text?: string): void;
  hide(): void;
}

export interface CelRiftTooltipElement extends CelRiftComponentElement {
  readonly open: boolean;
  show(on?: boolean): void;
  hide(): void;
}

export interface CelRiftDropzoneElement extends CelRiftComponentElement {
  selectFile(file: File | null): void;
  reset(): void;
  dropFile(name?: string, selectedFile?: File | null): void;
}

export interface CelRiftCommandElement extends CelRiftComponentElement {
  cutIn(): void;
  close(): void;
  execute(i: number): void;
}

export interface CelRiftAgentStatusElement extends CelRiftComponentElement {
  state: CelRiftAgentState;
  runTurn(): void;
  setState(st: CelRiftAgentState, fromDemo?: boolean): void;
}

export interface CelRiftSelectElement extends CelRiftComponentElement {
  value: string;
  disabled: boolean;
  openMenu(focus?: boolean, last?: boolean): void;
  close(withFx?: boolean): void;
  pick(val: string, idx: number): void;
}

export interface CelRiftPullRefreshElement extends CelRiftComponentElement {
  simulatePull(): void;
}

export interface CelRiftSwipeDeckElement extends CelRiftComponentElement {
  flick(dir?: -1 | 1): void;
}

export interface CelRiftStepperElement extends CelRiftComponentElement {
  value: number;
  readonly min: number;
  readonly max: number;
  step(delta: number): void;
}

export interface CelRiftCopyElement extends CelRiftComponentElement {
  readonly value: string;
  readonly label: string;
  copy(): Promise<boolean>;
}

export interface CelRiftAccordionElement extends CelRiftComponentElement {
  isOpen: boolean;
  toggle(): void;
  open(): void;
  close(): void;
}

export interface CelRiftSegmentedElement extends CelRiftComponentElement {
  readonly items: string[];
  get value(): string | null | undefined;
  set value(v: string);
  select(i: number, quiet?: boolean): void;
}

export interface CelRiftComposerElement extends CelRiftComponentElement {
  send(fromDemo?: boolean): void;
  simulateSend(): void;
}

export interface CelRiftOtpElement extends CelRiftComponentElement {
  clearAll(): void;
  simulateCombo(): void;
  runDigits(code?: string): void;
}

export interface CelRiftDialogElement extends CelRiftComponentElement {
  open(): void;
  close(reason?: string): void;
}

export interface CelRiftHoldButtonElement extends CelRiftComponentElement {
  reset(): void;
  simulateCharge(): void;
}

export interface CelRiftStarRatingElement extends CelRiftComponentElement {
  value: number;
  rate(val: number, withFx?: boolean, fromDemo?: boolean): void;
}

export interface CelRiftNotifyStackElement extends CelRiftComponentElement {
  incoming(label?: string): void;
  dismissOne(idx: number): void;
  clearAll(): void;
}

export interface CelRiftPopoverElement extends CelRiftComponentElement {
  open(focus?: number): void;
  close(): void;
}

export interface CelRiftSortableElement extends CelRiftComponentElement {
  simulateSwap(fromIdx?: number, toIdx?: number, refocus?: boolean): void;
}

export interface CelRiftDialElement extends CelRiftComponentElement {
  value: number;
  setValue(v: number, withFx?: boolean, scrubbing?: boolean): void;
  simulateOverdrive(): void;
}

export interface CelRiftBreadcrumbElement extends CelRiftComponentElement {}

export interface CelRiftPaginationElement extends CelRiftComponentElement { page: number; readonly total: number; }

export interface CelRiftAvatarElement extends CelRiftComponentElement {}

export interface CelRiftBadgeElement extends CelRiftComponentElement {}

export interface CelRiftCardElement extends CelRiftComponentElement {}

export interface CelRiftAlertElement extends CelRiftComponentElement { show(): void; }

export interface CelRiftNavigationItem { value: string; label: string; }
export interface CelRiftNavigationMenuElement extends CelRiftComponentElement { value: string; items: CelRiftNavigationItem[]; }

export interface CelRiftSidebarElement extends CelRiftComponentElement { open: boolean; }

export interface CelRiftDockElement extends CelRiftComponentElement { value: string; items: CelRiftNavigationItem[]; }

export interface CelRiftBottomNavigationElement extends CelRiftComponentElement { value: string; items: CelRiftNavigationItem[]; }

export interface CelRiftDataTableElement extends CelRiftComponentElement { rows: string[][]; }

export interface CelRiftTimelineElement extends CelRiftComponentElement {}

export interface CelRiftStatCounterElement extends CelRiftComponentElement { value: number; }

export interface CelRiftDrawerElement extends CelRiftComponentElement { readonly open: boolean; show(): void; close(): void; }

export interface CelRiftSkeletonElement extends CelRiftComponentElement {}

export interface CelRiftSpinnerElement extends CelRiftComponentElement {}

export interface CelRiftHoverCardElement extends CelRiftComponentElement { open: boolean; }

export interface CelRiftContextMenuElement extends CelRiftComponentElement { readonly open: boolean; show(): void; close(refocus?: boolean): void; }

export interface CelRiftDatePickerElement extends CelRiftComponentElement { value: string; disabled: boolean; }

export interface CelRiftColorPickerElement extends CelRiftComponentElement { value: string; disabled: boolean; }

export interface CelRiftComboboxElement extends CelRiftComponentElement { value: string; disabled: boolean; }

export interface CelRiftTextareaElement extends CelRiftComponentElement { value: string; disabled: boolean; }

export interface CelRiftRangeSliderElement extends CelRiftComponentElement { low: number; high: number; }

export interface CelRiftTagInputElement extends CelRiftComponentElement { tags: string[]; add(): void; }

export interface CelRiftAnimatedTextElement extends CelRiftComponentElement { replay(): void; }

export interface CelRiftMorphingCardElement extends CelRiftComponentElement { expanded: boolean; }

export interface CelRiftSpotlightElement extends CelRiftComponentElement {}

export interface CelRiftParticleFieldElement extends CelRiftComponentElement { playing: boolean; }

export interface CelRiftMagneticButtonElement extends CelRiftComponentElement { disabled: boolean; }

export interface CelRiftAnimatedCarouselElement extends CelRiftComponentElement { items: string[]; index: number; }

/** Documented events by custom-element tag; standard DOM events remain available. */
export interface CelRiftEventMap {
  'celrift-button': {
    'click': HTMLElementEventMap['click'];
  };
  'celrift-toggle': {
    'change': Event;
  };
  'celrift-slider': {
    'input': Event;
    'change': Event;
  };
  'celrift-checkbox': {
    'change': Event;
  };
  'celrift-radio': {
    'change': Event;
  };
  'celrift-input': {
    'input': Event;
    'change': Event;
  };
  'celrift-tabs': {
    'change': CustomEvent<{ index: number; value: string; label: string }>;
  };
  'celrift-progress': {
    'celrift:done': CustomEvent<null>;
  };
  'celrift-rating': {
    'change': Event;
  };
  'celrift-toast': {};
  'celrift-tooltip': {};
  'celrift-dropzone': {
    'change': CustomEvent<{ name: string; file: File | null; simulated: boolean }>;
    'fileerror': CustomEvent<{ reason: 'accept-mismatch'; name: string }>;
  };
  'celrift-command': {
    'execute': CustomEvent<{ item: { id: string; label: string; activeText: string } }>;
  };
  'celrift-agent-status': {
    'statechange': CustomEvent<{ state: CelRiftAgentState }>;
  };
  'celrift-select': {
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-pull-refresh': {
    'refresh': CustomEvent<{ count: number }>;
  };
  'celrift-swipe-deck': {
    'swipe': CustomEvent<{ dir: number; index: number; card: { num: string; tag: string; note: string } }>;
  };
  'celrift-stepper': {
    'change': CustomEvent<{ value: number; prev: number }>;
  };
  'celrift-copy': {
    'copy': CustomEvent<{ value: string }>;
    'copyerror': CustomEvent<{ reason: 'clipboard-unavailable' }>;
  };
  'celrift-accordion': {
    'toggle': CustomEvent<{ open: boolean }>;
  };
  'celrift-segmented': {
    'change': CustomEvent<{ index: number; value: string }>;
  };
  'celrift-composer': {
    'send': CustomEvent<{ text: string; simulated: boolean }>;
  };
  'celrift-otp': {
    'complete': CustomEvent<{ code: string }>;
  };
  'celrift-dialog': {
    'open': CustomEvent<null>;
    'close': CustomEvent<{ reason: string }>;
  };
  'celrift-hold-button': {
    'confirm': CustomEvent<null>;
  };
  'celrift-star-rating': {
    'change': CustomEvent<{ value: number }>;
  };
  'celrift-notify-stack': {
    'clear': CustomEvent<null>;
  };
  'celrift-popover': {
    'action': CustomEvent<{ action: string }>;
    'toggle': CustomEvent<{ open: boolean }>;
  };
  'celrift-sortable': {
    'reorder': CustomEvent<{ items: string[]; from: number; to: number }>;
  };
  'celrift-dial': {
    'change': CustomEvent<{ value: number }>;
  };
  'celrift-breadcrumb': {};
  'celrift-pagination': {
    'change': CustomEvent<{ page: number }>;
  };
  'celrift-avatar': {};
  'celrift-badge': {};
  'celrift-card': {};
  'celrift-alert': {
    'dismiss': CustomEvent<Record<string, never>>;
  };
  'celrift-navigation-menu': {
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-sidebar': {
    'toggle': CustomEvent<{ open: boolean }>;
  };
  'celrift-dock': {
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-bottom-navigation': {
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-data-table': {
    'sort': CustomEvent<{ direction: 'ascending' | 'descending' }>;
  };
  'celrift-timeline': {};
  'celrift-stat-counter': {};
  'celrift-drawer': {
    'toggle': CustomEvent<{ open: boolean }>;
  };
  'celrift-skeleton': {};
  'celrift-spinner': {};
  'celrift-hover-card': {
    'toggle': CustomEvent<{ open: boolean }>;
  };
  'celrift-context-menu': {
    'action': CustomEvent<{ action: string }>;
  };
  'celrift-date-picker': {
    'input': CustomEvent<{ value: string }>;
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-color-picker': {
    'input': CustomEvent<{ value: string }>;
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-combobox': {
    'input': CustomEvent<{ value: string }>;
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-textarea': {
    'input': CustomEvent<{ value: string }>;
    'change': CustomEvent<{ value: string }>;
  };
  'celrift-range-slider': {
    'input': CustomEvent<{ low: number; high: number }>;
    'change': CustomEvent<{ low: number; high: number }>;
  };
  'celrift-tag-input': {
    'change': CustomEvent<{ tags: string[] }>;
  };
  'celrift-animated-text': {};
  'celrift-morphing-card': {
    'toggle': CustomEvent<{ expanded: boolean }>;
  };
  'celrift-spotlight': {};
  'celrift-particle-field': {
    'toggle': CustomEvent<{ playing: boolean }>;
  };
  'celrift-magnetic-button': {
    'activate': CustomEvent<Record<string, never>>;
  };
  'celrift-animated-carousel': {
    'change': CustomEvent<{ index: number; value: string }>;
  };
}

export type CelRiftEventFor<T extends keyof CelRiftEventMap, K extends keyof CelRiftEventMap[T]> = CelRiftEventMap[T][K];

export interface CelRiftButtonElement {
  addEventListener(type: 'click', listener: (this: CelRiftButtonElement, event: CelRiftEventFor<'celrift-button', 'click'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'click', listener: (this: CelRiftButtonElement, event: CelRiftEventFor<'celrift-button', 'click'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftToggleElement {
  addEventListener(type: 'change', listener: (this: CelRiftToggleElement, event: CelRiftEventFor<'celrift-toggle', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftToggleElement, event: CelRiftEventFor<'celrift-toggle', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSliderElement {
  addEventListener(type: 'input', listener: (this: CelRiftSliderElement, event: CelRiftEventFor<'celrift-slider', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftSliderElement, event: CelRiftEventFor<'celrift-slider', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftSliderElement, event: CelRiftEventFor<'celrift-slider', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftSliderElement, event: CelRiftEventFor<'celrift-slider', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftCheckboxElement {
  addEventListener(type: 'change', listener: (this: CelRiftCheckboxElement, event: CelRiftEventFor<'celrift-checkbox', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftCheckboxElement, event: CelRiftEventFor<'celrift-checkbox', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftRadioElement {
  addEventListener(type: 'change', listener: (this: CelRiftRadioElement, event: CelRiftEventFor<'celrift-radio', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftRadioElement, event: CelRiftEventFor<'celrift-radio', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftInputElement {
  addEventListener(type: 'input', listener: (this: CelRiftInputElement, event: CelRiftEventFor<'celrift-input', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftInputElement, event: CelRiftEventFor<'celrift-input', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftInputElement, event: CelRiftEventFor<'celrift-input', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftInputElement, event: CelRiftEventFor<'celrift-input', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftTabsElement {
  addEventListener(type: 'change', listener: (this: CelRiftTabsElement, event: CelRiftEventFor<'celrift-tabs', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftTabsElement, event: CelRiftEventFor<'celrift-tabs', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftProgressElement {
  addEventListener(type: 'celrift:done', listener: (this: CelRiftProgressElement, event: CelRiftEventFor<'celrift-progress', 'celrift:done'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'celrift:done', listener: (this: CelRiftProgressElement, event: CelRiftEventFor<'celrift-progress', 'celrift:done'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftRatingElement {
  addEventListener(type: 'change', listener: (this: CelRiftRatingElement, event: CelRiftEventFor<'celrift-rating', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftRatingElement, event: CelRiftEventFor<'celrift-rating', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDropzoneElement {
  addEventListener(type: 'change', listener: (this: CelRiftDropzoneElement, event: CelRiftEventFor<'celrift-dropzone', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'fileerror', listener: (this: CelRiftDropzoneElement, event: CelRiftEventFor<'celrift-dropzone', 'fileerror'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftDropzoneElement, event: CelRiftEventFor<'celrift-dropzone', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'fileerror', listener: (this: CelRiftDropzoneElement, event: CelRiftEventFor<'celrift-dropzone', 'fileerror'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftCommandElement {
  addEventListener(type: 'execute', listener: (this: CelRiftCommandElement, event: CelRiftEventFor<'celrift-command', 'execute'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'execute', listener: (this: CelRiftCommandElement, event: CelRiftEventFor<'celrift-command', 'execute'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftAgentStatusElement {
  addEventListener(type: 'statechange', listener: (this: CelRiftAgentStatusElement, event: CelRiftEventFor<'celrift-agent-status', 'statechange'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'statechange', listener: (this: CelRiftAgentStatusElement, event: CelRiftEventFor<'celrift-agent-status', 'statechange'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSelectElement {
  addEventListener(type: 'change', listener: (this: CelRiftSelectElement, event: CelRiftEventFor<'celrift-select', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftSelectElement, event: CelRiftEventFor<'celrift-select', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftPullRefreshElement {
  addEventListener(type: 'refresh', listener: (this: CelRiftPullRefreshElement, event: CelRiftEventFor<'celrift-pull-refresh', 'refresh'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'refresh', listener: (this: CelRiftPullRefreshElement, event: CelRiftEventFor<'celrift-pull-refresh', 'refresh'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSwipeDeckElement {
  addEventListener(type: 'swipe', listener: (this: CelRiftSwipeDeckElement, event: CelRiftEventFor<'celrift-swipe-deck', 'swipe'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'swipe', listener: (this: CelRiftSwipeDeckElement, event: CelRiftEventFor<'celrift-swipe-deck', 'swipe'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftStepperElement {
  addEventListener(type: 'change', listener: (this: CelRiftStepperElement, event: CelRiftEventFor<'celrift-stepper', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftStepperElement, event: CelRiftEventFor<'celrift-stepper', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftCopyElement {
  addEventListener(type: 'copy', listener: (this: CelRiftCopyElement, event: CelRiftEventFor<'celrift-copy', 'copy'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'copyerror', listener: (this: CelRiftCopyElement, event: CelRiftEventFor<'celrift-copy', 'copyerror'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'copy', listener: (this: CelRiftCopyElement, event: CelRiftEventFor<'celrift-copy', 'copy'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'copyerror', listener: (this: CelRiftCopyElement, event: CelRiftEventFor<'celrift-copy', 'copyerror'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftAccordionElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftAccordionElement, event: CelRiftEventFor<'celrift-accordion', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftAccordionElement, event: CelRiftEventFor<'celrift-accordion', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSegmentedElement {
  addEventListener(type: 'change', listener: (this: CelRiftSegmentedElement, event: CelRiftEventFor<'celrift-segmented', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftSegmentedElement, event: CelRiftEventFor<'celrift-segmented', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftComposerElement {
  addEventListener(type: 'send', listener: (this: CelRiftComposerElement, event: CelRiftEventFor<'celrift-composer', 'send'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'send', listener: (this: CelRiftComposerElement, event: CelRiftEventFor<'celrift-composer', 'send'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftOtpElement {
  addEventListener(type: 'complete', listener: (this: CelRiftOtpElement, event: CelRiftEventFor<'celrift-otp', 'complete'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'complete', listener: (this: CelRiftOtpElement, event: CelRiftEventFor<'celrift-otp', 'complete'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDialogElement {
  addEventListener(type: 'open', listener: (this: CelRiftDialogElement, event: CelRiftEventFor<'celrift-dialog', 'open'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'close', listener: (this: CelRiftDialogElement, event: CelRiftEventFor<'celrift-dialog', 'close'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'open', listener: (this: CelRiftDialogElement, event: CelRiftEventFor<'celrift-dialog', 'open'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'close', listener: (this: CelRiftDialogElement, event: CelRiftEventFor<'celrift-dialog', 'close'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftHoldButtonElement {
  addEventListener(type: 'confirm', listener: (this: CelRiftHoldButtonElement, event: CelRiftEventFor<'celrift-hold-button', 'confirm'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'confirm', listener: (this: CelRiftHoldButtonElement, event: CelRiftEventFor<'celrift-hold-button', 'confirm'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftStarRatingElement {
  addEventListener(type: 'change', listener: (this: CelRiftStarRatingElement, event: CelRiftEventFor<'celrift-star-rating', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftStarRatingElement, event: CelRiftEventFor<'celrift-star-rating', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftNotifyStackElement {
  addEventListener(type: 'clear', listener: (this: CelRiftNotifyStackElement, event: CelRiftEventFor<'celrift-notify-stack', 'clear'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'clear', listener: (this: CelRiftNotifyStackElement, event: CelRiftEventFor<'celrift-notify-stack', 'clear'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftPopoverElement {
  addEventListener(type: 'action', listener: (this: CelRiftPopoverElement, event: CelRiftEventFor<'celrift-popover', 'action'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'toggle', listener: (this: CelRiftPopoverElement, event: CelRiftEventFor<'celrift-popover', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'action', listener: (this: CelRiftPopoverElement, event: CelRiftEventFor<'celrift-popover', 'action'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftPopoverElement, event: CelRiftEventFor<'celrift-popover', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSortableElement {
  addEventListener(type: 'reorder', listener: (this: CelRiftSortableElement, event: CelRiftEventFor<'celrift-sortable', 'reorder'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'reorder', listener: (this: CelRiftSortableElement, event: CelRiftEventFor<'celrift-sortable', 'reorder'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDialElement {
  addEventListener(type: 'change', listener: (this: CelRiftDialElement, event: CelRiftEventFor<'celrift-dial', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftDialElement, event: CelRiftEventFor<'celrift-dial', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftPaginationElement {
  addEventListener(type: 'change', listener: (this: CelRiftPaginationElement, event: CelRiftEventFor<'celrift-pagination', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftPaginationElement, event: CelRiftEventFor<'celrift-pagination', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftAlertElement {
  addEventListener(type: 'dismiss', listener: (this: CelRiftAlertElement, event: CelRiftEventFor<'celrift-alert', 'dismiss'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'dismiss', listener: (this: CelRiftAlertElement, event: CelRiftEventFor<'celrift-alert', 'dismiss'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftNavigationMenuElement {
  addEventListener(type: 'change', listener: (this: CelRiftNavigationMenuElement, event: CelRiftEventFor<'celrift-navigation-menu', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftNavigationMenuElement, event: CelRiftEventFor<'celrift-navigation-menu', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftSidebarElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftSidebarElement, event: CelRiftEventFor<'celrift-sidebar', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftSidebarElement, event: CelRiftEventFor<'celrift-sidebar', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDockElement {
  addEventListener(type: 'change', listener: (this: CelRiftDockElement, event: CelRiftEventFor<'celrift-dock', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftDockElement, event: CelRiftEventFor<'celrift-dock', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftBottomNavigationElement {
  addEventListener(type: 'change', listener: (this: CelRiftBottomNavigationElement, event: CelRiftEventFor<'celrift-bottom-navigation', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftBottomNavigationElement, event: CelRiftEventFor<'celrift-bottom-navigation', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDataTableElement {
  addEventListener(type: 'sort', listener: (this: CelRiftDataTableElement, event: CelRiftEventFor<'celrift-data-table', 'sort'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'sort', listener: (this: CelRiftDataTableElement, event: CelRiftEventFor<'celrift-data-table', 'sort'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDrawerElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftDrawerElement, event: CelRiftEventFor<'celrift-drawer', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftDrawerElement, event: CelRiftEventFor<'celrift-drawer', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftHoverCardElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftHoverCardElement, event: CelRiftEventFor<'celrift-hover-card', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftHoverCardElement, event: CelRiftEventFor<'celrift-hover-card', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftContextMenuElement {
  addEventListener(type: 'action', listener: (this: CelRiftContextMenuElement, event: CelRiftEventFor<'celrift-context-menu', 'action'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'action', listener: (this: CelRiftContextMenuElement, event: CelRiftEventFor<'celrift-context-menu', 'action'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftDatePickerElement {
  addEventListener(type: 'input', listener: (this: CelRiftDatePickerElement, event: CelRiftEventFor<'celrift-date-picker', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftDatePickerElement, event: CelRiftEventFor<'celrift-date-picker', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftDatePickerElement, event: CelRiftEventFor<'celrift-date-picker', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftDatePickerElement, event: CelRiftEventFor<'celrift-date-picker', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftColorPickerElement {
  addEventListener(type: 'input', listener: (this: CelRiftColorPickerElement, event: CelRiftEventFor<'celrift-color-picker', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftColorPickerElement, event: CelRiftEventFor<'celrift-color-picker', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftColorPickerElement, event: CelRiftEventFor<'celrift-color-picker', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftColorPickerElement, event: CelRiftEventFor<'celrift-color-picker', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftComboboxElement {
  addEventListener(type: 'input', listener: (this: CelRiftComboboxElement, event: CelRiftEventFor<'celrift-combobox', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftComboboxElement, event: CelRiftEventFor<'celrift-combobox', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftComboboxElement, event: CelRiftEventFor<'celrift-combobox', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftComboboxElement, event: CelRiftEventFor<'celrift-combobox', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftTextareaElement {
  addEventListener(type: 'input', listener: (this: CelRiftTextareaElement, event: CelRiftEventFor<'celrift-textarea', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftTextareaElement, event: CelRiftEventFor<'celrift-textarea', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftTextareaElement, event: CelRiftEventFor<'celrift-textarea', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftTextareaElement, event: CelRiftEventFor<'celrift-textarea', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftRangeSliderElement {
  addEventListener(type: 'input', listener: (this: CelRiftRangeSliderElement, event: CelRiftEventFor<'celrift-range-slider', 'input'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: 'change', listener: (this: CelRiftRangeSliderElement, event: CelRiftEventFor<'celrift-range-slider', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'input', listener: (this: CelRiftRangeSliderElement, event: CelRiftEventFor<'celrift-range-slider', 'input'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftRangeSliderElement, event: CelRiftEventFor<'celrift-range-slider', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftTagInputElement {
  addEventListener(type: 'change', listener: (this: CelRiftTagInputElement, event: CelRiftEventFor<'celrift-tag-input', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftTagInputElement, event: CelRiftEventFor<'celrift-tag-input', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftMorphingCardElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftMorphingCardElement, event: CelRiftEventFor<'celrift-morphing-card', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftMorphingCardElement, event: CelRiftEventFor<'celrift-morphing-card', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftParticleFieldElement {
  addEventListener(type: 'toggle', listener: (this: CelRiftParticleFieldElement, event: CelRiftEventFor<'celrift-particle-field', 'toggle'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'toggle', listener: (this: CelRiftParticleFieldElement, event: CelRiftEventFor<'celrift-particle-field', 'toggle'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftMagneticButtonElement {
  addEventListener(type: 'activate', listener: (this: CelRiftMagneticButtonElement, event: CelRiftEventFor<'celrift-magnetic-button', 'activate'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'activate', listener: (this: CelRiftMagneticButtonElement, event: CelRiftEventFor<'celrift-magnetic-button', 'activate'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}

export interface CelRiftAnimatedCarouselElement {
  addEventListener(type: 'change', listener: (this: CelRiftAnimatedCarouselElement, event: CelRiftEventFor<'celrift-animated-carousel', 'change'>) => void, options?: boolean | AddEventListenerOptions): void;
  addEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: 'change', listener: (this: CelRiftAnimatedCarouselElement, event: CelRiftEventFor<'celrift-animated-carousel', 'change'>) => void, options?: boolean | EventListenerOptions): void;
  removeEventListener<K extends keyof HTMLElementEventMap>(type: K, listener: (this: HTMLElement, event: HTMLElementEventMap[K]) => any, options?: boolean | EventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | EventListenerOptions): void;
}
