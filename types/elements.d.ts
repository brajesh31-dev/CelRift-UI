// Selected, documented public component API. Runtime registration is browser-only.
export type CelRiftAgentState = 'idle' | 'thinking' | 'tool' | 'streaming' | 'done';

export interface CelRiftButtonElement extends HTMLElement {
  readonly primary: boolean;
  disabled: boolean;
  click(): void;
  done(hold?: number): void;
}

export interface CelRiftToggleElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
  flip(): void;
}

export interface CelRiftSliderElement extends HTMLElement {
  get value(): string;
  set value(v: string | number);
  readonly valueAsNumber: number;
  disabled: boolean;
}

export interface CelRiftCheckboxElement extends HTMLElement {
  checked: boolean;
  disabled: boolean;
  readonly value: string;
}

export interface CelRiftRadioElement extends HTMLElement {
  value: string;
  disabled: boolean;
}

export interface CelRiftInputElement extends HTMLElement {
  value: string;
  disabled: boolean;
}

export interface CelRiftTabsElement extends HTMLElement {
  selected: number;
  readonly value: string | undefined;
  go(i: number, quiet?: boolean): void;
}

export interface CelRiftProgressElement extends HTMLElement {
  value: number;
  readonly done: boolean;
  set(n: number, instant?: boolean): void;
  reset(): void;
}

export interface CelRiftRatingElement extends HTMLElement {
  value: number;
  disabled: boolean;
  set(n: number, quiet?: boolean): void;
}

export interface CelRiftToastElement extends HTMLElement {
  readonly open: boolean;
  show(text?: string): void;
  hide(): void;
}

export interface CelRiftTooltipElement extends HTMLElement {
  readonly open: boolean;
  show(on?: boolean): void;
  hide(): void;
}

export interface CelRiftDropzoneElement extends HTMLElement {
  selectFile(file: File | null): void;
  reset(): void;
  dropFile(name?: string, selectedFile?: File | null): void;
}

export interface CelRiftCommandElement extends HTMLElement {
  cutIn(): void;
  close(): void;
  execute(i: number): void;
}

export interface CelRiftAgentStatusElement extends HTMLElement {
  state: CelRiftAgentState;
  runTurn(): void;
  setState(st: CelRiftAgentState, fromDemo?: boolean): void;
}

export interface CelRiftSelectElement extends HTMLElement {
  value: string;
  disabled: boolean;
  openMenu(focus?: boolean, last?: boolean): void;
  close(withFx?: boolean): void;
  pick(val: string, idx: number): void;
}

export interface CelRiftPullRefreshElement extends HTMLElement {
  simulatePull(): void;
}

export interface CelRiftSwipeDeckElement extends HTMLElement {
  flick(dir?: -1 | 1): void;
}

export interface CelRiftStepperElement extends HTMLElement {
  value: number;
  readonly min: number;
  readonly max: number;
  step(delta: number): void;
}

export interface CelRiftCopyElement extends HTMLElement {
  readonly value: string;
  readonly label: string;
  copy(): Promise<boolean>;
}

export interface CelRiftAccordionElement extends HTMLElement {
  isOpen: boolean;
  toggle(): void;
  open(): void;
  close(): void;
}

export interface CelRiftSegmentedElement extends HTMLElement {
  readonly items: string[];
  get value(): string | null | undefined;
  set value(v: string);
  select(i: number, quiet?: boolean): void;
}

export interface CelRiftComposerElement extends HTMLElement {
  send(fromDemo?: boolean): void;
  simulateSend(): void;
}

export interface CelRiftOtpElement extends HTMLElement {
  clearAll(): void;
  simulateCombo(): void;
  runDigits(code?: string): void;
}

export interface CelRiftDialogElement extends HTMLElement {
  open(): void;
  close(reason?: string): void;
}

export interface CelRiftHoldButtonElement extends HTMLElement {
  reset(): void;
  simulateCharge(): void;
}

export interface CelRiftStarRatingElement extends HTMLElement {
  value: number;
  rate(val: number, withFx?: boolean, fromDemo?: boolean): void;
}

export interface CelRiftNotifyStackElement extends HTMLElement {
  incoming(label?: string): void;
  dismissOne(idx: number): void;
  clearAll(): void;
}

export interface CelRiftPopoverElement extends HTMLElement {
  open(focus?: number): void;
  close(): void;
}

export interface CelRiftSortableElement extends HTMLElement {
  simulateSwap(fromIdx?: number, toIdx?: number, refocus?: boolean): void;
}

export interface CelRiftDialElement extends HTMLElement {
  value: number;
  setValue(v: number, withFx?: boolean, scrubbing?: boolean): void;
  simulateOverdrive(): void;
}
