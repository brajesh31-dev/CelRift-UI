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

export interface CelRiftNavigationMenuElement extends CelRiftComponentElement { value: string; }

export interface CelRiftSidebarElement extends CelRiftComponentElement { open: boolean; }

export interface CelRiftDockElement extends CelRiftComponentElement { value: string; }

export interface CelRiftBottomNavigationElement extends CelRiftComponentElement { value: string; }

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
