import 'celrift-ui';
import 'celrift-ui/button';
import type { CelRiftButtonElement, CelRiftAgentState } from 'celrift-ui';
const button: CelRiftButtonElement = document.createElement('celrift-button');
button.disabled = true;
button.done(1);
const slider = document.createElement('celrift-slider');
slider.value = 42;
const value: number = slider.valueAsNumber;
const state: CelRiftAgentState = 'thinking';
document.createElement('celrift-agent-status').setState(state);
const progress = document.createElement('celrift-progress');
progress.set(0.5, true);
const done: boolean = progress.done;
const copied: Promise<boolean> = document.createElement('celrift-copy').copy();
window.CelRiftFX?.advance(0.016);
// @ts-expect-error completion is a boolean property, not a method
progress.done();
// @ts-expect-error invalid documented agent state
document.createElement('celrift-agent-status').setState('unknown');
void [value, done, copied];

const cancel = window.CelRiftFX?.later(100, () => {});
cancel?.();
const pending: number | undefined = window.CelRiftFX?.diagnostics().pendingTimers;
void pending;

window.CelRiftFX?.setQuality('balanced');
window.CelRiftFX?.setPreset('gentle');
// @ts-expect-error unsupported rendering mode
window.CelRiftFX?.setQuality('ultra');

const focused: boolean = button.focusControl({preventScroll:true});
void focused;

const pagination=document.createElement('celrift-pagination');
pagination.page=2;
const tags=document.createElement('celrift-tag-input');
tags.tags=['design'];
const carousel=document.createElement('celrift-animated-carousel');
carousel.index=1;
// @ts-expect-error page is a number
pagination.page='two';
