// Compile-only contract checks for all 60 component subpaths and event payloads.
import 'celrift-ui';
import type { CelRiftEventFor, CelRiftComponentElement, CelRiftSpring } from 'celrift-ui';
import 'celrift-ui/button';
import type { CelRiftButtonElement } from 'celrift-ui/button';
import 'celrift-ui/toggle';
import type { CelRiftToggleElement } from 'celrift-ui/toggle';
import 'celrift-ui/slider';
import type { CelRiftSliderElement } from 'celrift-ui/slider';
import 'celrift-ui/checkbox';
import type { CelRiftCheckboxElement } from 'celrift-ui/checkbox';
import 'celrift-ui/radio';
import type { CelRiftRadioElement } from 'celrift-ui/radio';
import 'celrift-ui/input';
import type { CelRiftInputElement } from 'celrift-ui/input';
import 'celrift-ui/tabs';
import type { CelRiftTabsElement } from 'celrift-ui/tabs';
import 'celrift-ui/progress';
import type { CelRiftProgressElement } from 'celrift-ui/progress';
import 'celrift-ui/rating';
import type { CelRiftRatingElement } from 'celrift-ui/rating';
import 'celrift-ui/toast';
import type { CelRiftToastElement } from 'celrift-ui/toast';
import 'celrift-ui/tooltip';
import type { CelRiftTooltipElement } from 'celrift-ui/tooltip';
import 'celrift-ui/dropzone';
import type { CelRiftDropzoneElement } from 'celrift-ui/dropzone';
import 'celrift-ui/command';
import type { CelRiftCommandElement } from 'celrift-ui/command';
import 'celrift-ui/agent-status';
import type { CelRiftAgentStatusElement } from 'celrift-ui/agent-status';
import 'celrift-ui/select';
import type { CelRiftSelectElement } from 'celrift-ui/select';
import 'celrift-ui/pull-refresh';
import type { CelRiftPullRefreshElement } from 'celrift-ui/pull-refresh';
import 'celrift-ui/swipe-deck';
import type { CelRiftSwipeDeckElement } from 'celrift-ui/swipe-deck';
import 'celrift-ui/stepper';
import type { CelRiftStepperElement } from 'celrift-ui/stepper';
import 'celrift-ui/copy';
import type { CelRiftCopyElement } from 'celrift-ui/copy';
import 'celrift-ui/accordion';
import type { CelRiftAccordionElement } from 'celrift-ui/accordion';
import 'celrift-ui/segmented';
import type { CelRiftSegmentedElement } from 'celrift-ui/segmented';
import 'celrift-ui/composer';
import type { CelRiftComposerElement } from 'celrift-ui/composer';
import 'celrift-ui/otp';
import type { CelRiftOtpElement } from 'celrift-ui/otp';
import 'celrift-ui/dialog';
import type { CelRiftDialogElement } from 'celrift-ui/dialog';
import 'celrift-ui/hold-button';
import type { CelRiftHoldButtonElement } from 'celrift-ui/hold-button';
import 'celrift-ui/star-rating';
import type { CelRiftStarRatingElement } from 'celrift-ui/star-rating';
import 'celrift-ui/notify-stack';
import type { CelRiftNotifyStackElement } from 'celrift-ui/notify-stack';
import 'celrift-ui/popover';
import type { CelRiftPopoverElement } from 'celrift-ui/popover';
import 'celrift-ui/sortable';
import type { CelRiftSortableElement } from 'celrift-ui/sortable';
import 'celrift-ui/dial';
import type { CelRiftDialElement } from 'celrift-ui/dial';
import 'celrift-ui/breadcrumb';
import type { CelRiftBreadcrumbElement } from 'celrift-ui/breadcrumb';
import 'celrift-ui/pagination';
import type { CelRiftPaginationElement } from 'celrift-ui/pagination';
import 'celrift-ui/avatar';
import type { CelRiftAvatarElement } from 'celrift-ui/avatar';
import 'celrift-ui/badge';
import type { CelRiftBadgeElement } from 'celrift-ui/badge';
import 'celrift-ui/card';
import type { CelRiftCardElement } from 'celrift-ui/card';
import 'celrift-ui/alert';
import type { CelRiftAlertElement } from 'celrift-ui/alert';
import 'celrift-ui/navigation-menu';
import type { CelRiftNavigationMenuElement } from 'celrift-ui/navigation-menu';
import 'celrift-ui/sidebar';
import type { CelRiftSidebarElement } from 'celrift-ui/sidebar';
import 'celrift-ui/dock';
import type { CelRiftDockElement } from 'celrift-ui/dock';
import 'celrift-ui/bottom-navigation';
import type { CelRiftBottomNavigationElement } from 'celrift-ui/bottom-navigation';
import 'celrift-ui/data-table';
import type { CelRiftDataTableElement } from 'celrift-ui/data-table';
import 'celrift-ui/timeline';
import type { CelRiftTimelineElement } from 'celrift-ui/timeline';
import 'celrift-ui/stat-counter';
import type { CelRiftStatCounterElement } from 'celrift-ui/stat-counter';
import 'celrift-ui/drawer';
import type { CelRiftDrawerElement } from 'celrift-ui/drawer';
import 'celrift-ui/skeleton';
import type { CelRiftSkeletonElement } from 'celrift-ui/skeleton';
import 'celrift-ui/spinner';
import type { CelRiftSpinnerElement } from 'celrift-ui/spinner';
import 'celrift-ui/hover-card';
import type { CelRiftHoverCardElement } from 'celrift-ui/hover-card';
import 'celrift-ui/context-menu';
import type { CelRiftContextMenuElement } from 'celrift-ui/context-menu';
import 'celrift-ui/date-picker';
import type { CelRiftDatePickerElement } from 'celrift-ui/date-picker';
import 'celrift-ui/color-picker';
import type { CelRiftColorPickerElement } from 'celrift-ui/color-picker';
import 'celrift-ui/combobox';
import type { CelRiftComboboxElement } from 'celrift-ui/combobox';
import 'celrift-ui/textarea';
import type { CelRiftTextareaElement } from 'celrift-ui/textarea';
import 'celrift-ui/range-slider';
import type { CelRiftRangeSliderElement } from 'celrift-ui/range-slider';
import 'celrift-ui/tag-input';
import type { CelRiftTagInputElement } from 'celrift-ui/tag-input';
import 'celrift-ui/animated-text';
import type { CelRiftAnimatedTextElement } from 'celrift-ui/animated-text';
import 'celrift-ui/morphing-card';
import type { CelRiftMorphingCardElement } from 'celrift-ui/morphing-card';
import 'celrift-ui/spotlight';
import type { CelRiftSpotlightElement } from 'celrift-ui/spotlight';
import 'celrift-ui/particle-field';
import type { CelRiftParticleFieldElement } from 'celrift-ui/particle-field';
import 'celrift-ui/magnetic-button';
import type { CelRiftMagneticButtonElement } from 'celrift-ui/magnetic-button';
import 'celrift-ui/animated-carousel';
import type { CelRiftAnimatedCarouselElement } from 'celrift-ui/animated-carousel';

{
  const el: CelRiftButtonElement = document.createElement('celrift-button');
  const base: CelRiftComponentElement = el;
  const query: CelRiftButtonElement | null = document.querySelector('celrift-button');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_click = (event: CelRiftEventFor<'celrift-button', 'click'>) => { void event.type; };
  el.addEventListener('click', listener_click);
  el.removeEventListener('click', listener_click);
  el.addEventListener('click', event => { const typed: CelRiftEventFor<'celrift-button', 'click'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftToggleElement = document.createElement('celrift-toggle');
  const base: CelRiftComponentElement = el;
  const query: CelRiftToggleElement | null = document.querySelector('celrift-toggle');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-toggle', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-toggle', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSliderElement = document.createElement('celrift-slider');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSliderElement | null = document.querySelector('celrift-slider');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-slider', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-slider', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-slider', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-slider', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftCheckboxElement = document.createElement('celrift-checkbox');
  const base: CelRiftComponentElement = el;
  const query: CelRiftCheckboxElement | null = document.querySelector('celrift-checkbox');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-checkbox', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-checkbox', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftRadioElement = document.createElement('celrift-radio');
  const base: CelRiftComponentElement = el;
  const query: CelRiftRadioElement | null = document.querySelector('celrift-radio');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-radio', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-radio', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftInputElement = document.createElement('celrift-input');
  const base: CelRiftComponentElement = el;
  const query: CelRiftInputElement | null = document.querySelector('celrift-input');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-input', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-input', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-input', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-input', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftTabsElement = document.createElement('celrift-tabs');
  const base: CelRiftComponentElement = el;
  const query: CelRiftTabsElement | null = document.querySelector('celrift-tabs');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-tabs', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-tabs', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftProgressElement = document.createElement('celrift-progress');
  const base: CelRiftComponentElement = el;
  const query: CelRiftProgressElement | null = document.querySelector('celrift-progress');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_celrift_done = (event: CelRiftEventFor<'celrift-progress', 'celrift:done'>) => { void event.type; };
  el.addEventListener('celrift:done', listener_celrift_done);
  el.removeEventListener('celrift:done', listener_celrift_done);
  el.addEventListener('celrift:done', event => { const typed: CelRiftEventFor<'celrift-progress', 'celrift:done'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftRatingElement = document.createElement('celrift-rating');
  const base: CelRiftComponentElement = el;
  const query: CelRiftRatingElement | null = document.querySelector('celrift-rating');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-rating', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-rating', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftToastElement = document.createElement('celrift-toast');
  const base: CelRiftComponentElement = el;
  const query: CelRiftToastElement | null = document.querySelector('celrift-toast');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftTooltipElement = document.createElement('celrift-tooltip');
  const base: CelRiftComponentElement = el;
  const query: CelRiftTooltipElement | null = document.querySelector('celrift-tooltip');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDropzoneElement = document.createElement('celrift-dropzone');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDropzoneElement | null = document.querySelector('celrift-dropzone');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-dropzone', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-dropzone', 'change'> = event; void typed; });
  const listener_fileerror = (event: CelRiftEventFor<'celrift-dropzone', 'fileerror'>) => { void event.type; };
  el.addEventListener('fileerror', listener_fileerror);
  el.removeEventListener('fileerror', listener_fileerror);
  el.addEventListener('fileerror', event => { const typed: CelRiftEventFor<'celrift-dropzone', 'fileerror'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftCommandElement = document.createElement('celrift-command');
  const base: CelRiftComponentElement = el;
  const query: CelRiftCommandElement | null = document.querySelector('celrift-command');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_execute = (event: CelRiftEventFor<'celrift-command', 'execute'>) => { void event.type; };
  el.addEventListener('execute', listener_execute);
  el.removeEventListener('execute', listener_execute);
  el.addEventListener('execute', event => { const typed: CelRiftEventFor<'celrift-command', 'execute'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAgentStatusElement = document.createElement('celrift-agent-status');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAgentStatusElement | null = document.querySelector('celrift-agent-status');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_statechange = (event: CelRiftEventFor<'celrift-agent-status', 'statechange'>) => { void event.type; };
  el.addEventListener('statechange', listener_statechange);
  el.removeEventListener('statechange', listener_statechange);
  el.addEventListener('statechange', event => { const typed: CelRiftEventFor<'celrift-agent-status', 'statechange'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSelectElement = document.createElement('celrift-select');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSelectElement | null = document.querySelector('celrift-select');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-select', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-select', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftPullRefreshElement = document.createElement('celrift-pull-refresh');
  const base: CelRiftComponentElement = el;
  const query: CelRiftPullRefreshElement | null = document.querySelector('celrift-pull-refresh');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_refresh = (event: CelRiftEventFor<'celrift-pull-refresh', 'refresh'>) => { void event.type; };
  el.addEventListener('refresh', listener_refresh);
  el.removeEventListener('refresh', listener_refresh);
  el.addEventListener('refresh', event => { const typed: CelRiftEventFor<'celrift-pull-refresh', 'refresh'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSwipeDeckElement = document.createElement('celrift-swipe-deck');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSwipeDeckElement | null = document.querySelector('celrift-swipe-deck');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_swipe = (event: CelRiftEventFor<'celrift-swipe-deck', 'swipe'>) => { void event.type; };
  el.addEventListener('swipe', listener_swipe);
  el.removeEventListener('swipe', listener_swipe);
  el.addEventListener('swipe', event => { const typed: CelRiftEventFor<'celrift-swipe-deck', 'swipe'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftStepperElement = document.createElement('celrift-stepper');
  const base: CelRiftComponentElement = el;
  const query: CelRiftStepperElement | null = document.querySelector('celrift-stepper');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-stepper', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-stepper', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftCopyElement = document.createElement('celrift-copy');
  const base: CelRiftComponentElement = el;
  const query: CelRiftCopyElement | null = document.querySelector('celrift-copy');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_copy = (event: CelRiftEventFor<'celrift-copy', 'copy'>) => { void event.type; };
  el.addEventListener('copy', listener_copy);
  el.removeEventListener('copy', listener_copy);
  el.addEventListener('copy', event => { const typed: CelRiftEventFor<'celrift-copy', 'copy'> = event; void typed; });
  const listener_copyerror = (event: CelRiftEventFor<'celrift-copy', 'copyerror'>) => { void event.type; };
  el.addEventListener('copyerror', listener_copyerror);
  el.removeEventListener('copyerror', listener_copyerror);
  el.addEventListener('copyerror', event => { const typed: CelRiftEventFor<'celrift-copy', 'copyerror'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAccordionElement = document.createElement('celrift-accordion');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAccordionElement | null = document.querySelector('celrift-accordion');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-accordion', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-accordion', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSegmentedElement = document.createElement('celrift-segmented');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSegmentedElement | null = document.querySelector('celrift-segmented');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-segmented', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-segmented', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftComposerElement = document.createElement('celrift-composer');
  const base: CelRiftComponentElement = el;
  const query: CelRiftComposerElement | null = document.querySelector('celrift-composer');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_send = (event: CelRiftEventFor<'celrift-composer', 'send'>) => { void event.type; };
  el.addEventListener('send', listener_send);
  el.removeEventListener('send', listener_send);
  el.addEventListener('send', event => { const typed: CelRiftEventFor<'celrift-composer', 'send'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftOtpElement = document.createElement('celrift-otp');
  const base: CelRiftComponentElement = el;
  const query: CelRiftOtpElement | null = document.querySelector('celrift-otp');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_complete = (event: CelRiftEventFor<'celrift-otp', 'complete'>) => { void event.type; };
  el.addEventListener('complete', listener_complete);
  el.removeEventListener('complete', listener_complete);
  el.addEventListener('complete', event => { const typed: CelRiftEventFor<'celrift-otp', 'complete'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDialogElement = document.createElement('celrift-dialog');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDialogElement | null = document.querySelector('celrift-dialog');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_open = (event: CelRiftEventFor<'celrift-dialog', 'open'>) => { void event.type; };
  el.addEventListener('open', listener_open);
  el.removeEventListener('open', listener_open);
  el.addEventListener('open', event => { const typed: CelRiftEventFor<'celrift-dialog', 'open'> = event; void typed; });
  const listener_close = (event: CelRiftEventFor<'celrift-dialog', 'close'>) => { void event.type; };
  el.addEventListener('close', listener_close);
  el.removeEventListener('close', listener_close);
  el.addEventListener('close', event => { const typed: CelRiftEventFor<'celrift-dialog', 'close'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftHoldButtonElement = document.createElement('celrift-hold-button');
  const base: CelRiftComponentElement = el;
  const query: CelRiftHoldButtonElement | null = document.querySelector('celrift-hold-button');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_confirm = (event: CelRiftEventFor<'celrift-hold-button', 'confirm'>) => { void event.type; };
  el.addEventListener('confirm', listener_confirm);
  el.removeEventListener('confirm', listener_confirm);
  el.addEventListener('confirm', event => { const typed: CelRiftEventFor<'celrift-hold-button', 'confirm'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftStarRatingElement = document.createElement('celrift-star-rating');
  const base: CelRiftComponentElement = el;
  const query: CelRiftStarRatingElement | null = document.querySelector('celrift-star-rating');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-star-rating', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-star-rating', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftNotifyStackElement = document.createElement('celrift-notify-stack');
  const base: CelRiftComponentElement = el;
  const query: CelRiftNotifyStackElement | null = document.querySelector('celrift-notify-stack');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_clear = (event: CelRiftEventFor<'celrift-notify-stack', 'clear'>) => { void event.type; };
  el.addEventListener('clear', listener_clear);
  el.removeEventListener('clear', listener_clear);
  el.addEventListener('clear', event => { const typed: CelRiftEventFor<'celrift-notify-stack', 'clear'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftPopoverElement = document.createElement('celrift-popover');
  const base: CelRiftComponentElement = el;
  const query: CelRiftPopoverElement | null = document.querySelector('celrift-popover');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_action = (event: CelRiftEventFor<'celrift-popover', 'action'>) => { void event.type; };
  el.addEventListener('action', listener_action);
  el.removeEventListener('action', listener_action);
  el.addEventListener('action', event => { const typed: CelRiftEventFor<'celrift-popover', 'action'> = event; void typed; });
  const listener_toggle = (event: CelRiftEventFor<'celrift-popover', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-popover', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSortableElement = document.createElement('celrift-sortable');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSortableElement | null = document.querySelector('celrift-sortable');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_reorder = (event: CelRiftEventFor<'celrift-sortable', 'reorder'>) => { void event.type; };
  el.addEventListener('reorder', listener_reorder);
  el.removeEventListener('reorder', listener_reorder);
  el.addEventListener('reorder', event => { const typed: CelRiftEventFor<'celrift-sortable', 'reorder'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDialElement = document.createElement('celrift-dial');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDialElement | null = document.querySelector('celrift-dial');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-dial', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-dial', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftBreadcrumbElement = document.createElement('celrift-breadcrumb');
  const base: CelRiftComponentElement = el;
  const query: CelRiftBreadcrumbElement | null = document.querySelector('celrift-breadcrumb');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftPaginationElement = document.createElement('celrift-pagination');
  const base: CelRiftComponentElement = el;
  const query: CelRiftPaginationElement | null = document.querySelector('celrift-pagination');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-pagination', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-pagination', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAvatarElement = document.createElement('celrift-avatar');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAvatarElement | null = document.querySelector('celrift-avatar');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftBadgeElement = document.createElement('celrift-badge');
  const base: CelRiftComponentElement = el;
  const query: CelRiftBadgeElement | null = document.querySelector('celrift-badge');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftCardElement = document.createElement('celrift-card');
  const base: CelRiftComponentElement = el;
  const query: CelRiftCardElement | null = document.querySelector('celrift-card');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAlertElement = document.createElement('celrift-alert');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAlertElement | null = document.querySelector('celrift-alert');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_dismiss = (event: CelRiftEventFor<'celrift-alert', 'dismiss'>) => { void event.type; };
  el.addEventListener('dismiss', listener_dismiss);
  el.removeEventListener('dismiss', listener_dismiss);
  el.addEventListener('dismiss', event => { const typed: CelRiftEventFor<'celrift-alert', 'dismiss'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftNavigationMenuElement = document.createElement('celrift-navigation-menu');
  el.items = [{value:'custom',label:'Custom'}];
  const firstLabel: string = el.items[0].label;
  void firstLabel;
  const base: CelRiftComponentElement = el;
  const query: CelRiftNavigationMenuElement | null = document.querySelector('celrift-navigation-menu');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-navigation-menu', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-navigation-menu', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSidebarElement = document.createElement('celrift-sidebar');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSidebarElement | null = document.querySelector('celrift-sidebar');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-sidebar', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-sidebar', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDockElement = document.createElement('celrift-dock');
  el.items = [{value:'custom',label:'Custom'}];
  const firstLabel: string = el.items[0].label;
  void firstLabel;
  const base: CelRiftComponentElement = el;
  const query: CelRiftDockElement | null = document.querySelector('celrift-dock');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-dock', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-dock', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftBottomNavigationElement = document.createElement('celrift-bottom-navigation');
  el.items = [{value:'custom',label:'Custom'}];
  const firstLabel: string = el.items[0].label;
  void firstLabel;
  const base: CelRiftComponentElement = el;
  const query: CelRiftBottomNavigationElement | null = document.querySelector('celrift-bottom-navigation');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-bottom-navigation', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-bottom-navigation', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDataTableElement = document.createElement('celrift-data-table');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDataTableElement | null = document.querySelector('celrift-data-table');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_sort = (event: CelRiftEventFor<'celrift-data-table', 'sort'>) => { void event.type; };
  el.addEventListener('sort', listener_sort);
  el.removeEventListener('sort', listener_sort);
  el.addEventListener('sort', event => { const typed: CelRiftEventFor<'celrift-data-table', 'sort'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftTimelineElement = document.createElement('celrift-timeline');
  const base: CelRiftComponentElement = el;
  const query: CelRiftTimelineElement | null = document.querySelector('celrift-timeline');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftStatCounterElement = document.createElement('celrift-stat-counter');
  const base: CelRiftComponentElement = el;
  const query: CelRiftStatCounterElement | null = document.querySelector('celrift-stat-counter');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDrawerElement = document.createElement('celrift-drawer');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDrawerElement | null = document.querySelector('celrift-drawer');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-drawer', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-drawer', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSkeletonElement = document.createElement('celrift-skeleton');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSkeletonElement | null = document.querySelector('celrift-skeleton');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSpinnerElement = document.createElement('celrift-spinner');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSpinnerElement | null = document.querySelector('celrift-spinner');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftHoverCardElement = document.createElement('celrift-hover-card');
  const base: CelRiftComponentElement = el;
  const query: CelRiftHoverCardElement | null = document.querySelector('celrift-hover-card');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-hover-card', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-hover-card', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftContextMenuElement = document.createElement('celrift-context-menu');
  const base: CelRiftComponentElement = el;
  const query: CelRiftContextMenuElement | null = document.querySelector('celrift-context-menu');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_action = (event: CelRiftEventFor<'celrift-context-menu', 'action'>) => { void event.type; };
  el.addEventListener('action', listener_action);
  el.removeEventListener('action', listener_action);
  el.addEventListener('action', event => { const typed: CelRiftEventFor<'celrift-context-menu', 'action'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftDatePickerElement = document.createElement('celrift-date-picker');
  const base: CelRiftComponentElement = el;
  const query: CelRiftDatePickerElement | null = document.querySelector('celrift-date-picker');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-date-picker', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-date-picker', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-date-picker', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-date-picker', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftColorPickerElement = document.createElement('celrift-color-picker');
  const base: CelRiftComponentElement = el;
  const query: CelRiftColorPickerElement | null = document.querySelector('celrift-color-picker');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-color-picker', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-color-picker', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-color-picker', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-color-picker', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftComboboxElement = document.createElement('celrift-combobox');
  const base: CelRiftComponentElement = el;
  const query: CelRiftComboboxElement | null = document.querySelector('celrift-combobox');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-combobox', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-combobox', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-combobox', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-combobox', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftTextareaElement = document.createElement('celrift-textarea');
  const base: CelRiftComponentElement = el;
  const query: CelRiftTextareaElement | null = document.querySelector('celrift-textarea');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-textarea', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-textarea', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-textarea', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-textarea', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftRangeSliderElement = document.createElement('celrift-range-slider');
  const base: CelRiftComponentElement = el;
  const query: CelRiftRangeSliderElement | null = document.querySelector('celrift-range-slider');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_input = (event: CelRiftEventFor<'celrift-range-slider', 'input'>) => { void event.type; };
  el.addEventListener('input', listener_input);
  el.removeEventListener('input', listener_input);
  el.addEventListener('input', event => { const typed: CelRiftEventFor<'celrift-range-slider', 'input'> = event; void typed; });
  const listener_change = (event: CelRiftEventFor<'celrift-range-slider', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-range-slider', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftTagInputElement = document.createElement('celrift-tag-input');
  const base: CelRiftComponentElement = el;
  const query: CelRiftTagInputElement | null = document.querySelector('celrift-tag-input');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-tag-input', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-tag-input', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAnimatedTextElement = document.createElement('celrift-animated-text');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAnimatedTextElement | null = document.querySelector('celrift-animated-text');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftMorphingCardElement = document.createElement('celrift-morphing-card');
  const base: CelRiftComponentElement = el;
  const query: CelRiftMorphingCardElement | null = document.querySelector('celrift-morphing-card');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-morphing-card', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-morphing-card', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftSpotlightElement = document.createElement('celrift-spotlight');
  const base: CelRiftComponentElement = el;
  const query: CelRiftSpotlightElement | null = document.querySelector('celrift-spotlight');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftParticleFieldElement = document.createElement('celrift-particle-field');
  const base: CelRiftComponentElement = el;
  const query: CelRiftParticleFieldElement | null = document.querySelector('celrift-particle-field');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_toggle = (event: CelRiftEventFor<'celrift-particle-field', 'toggle'>) => { void event.type; };
  el.addEventListener('toggle', listener_toggle);
  el.removeEventListener('toggle', listener_toggle);
  el.addEventListener('toggle', event => { const typed: CelRiftEventFor<'celrift-particle-field', 'toggle'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftMagneticButtonElement = document.createElement('celrift-magnetic-button');
  const base: CelRiftComponentElement = el;
  const query: CelRiftMagneticButtonElement | null = document.querySelector('celrift-magnetic-button');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_activate = (event: CelRiftEventFor<'celrift-magnetic-button', 'activate'>) => { void event.type; };
  el.addEventListener('activate', listener_activate);
  el.removeEventListener('activate', listener_activate);
  el.addEventListener('activate', event => { const typed: CelRiftEventFor<'celrift-magnetic-button', 'activate'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

{
  const el: CelRiftAnimatedCarouselElement = document.createElement('celrift-animated-carousel');
  const base: CelRiftComponentElement = el;
  const query: CelRiftAnimatedCarouselElement | null = document.querySelector('celrift-animated-carousel');
  const focused: boolean = el.focusControl({preventScroll: true});
  void [base, query, focused];
  const listener_change = (event: CelRiftEventFor<'celrift-animated-carousel', 'change'>) => { void event.type; };
  el.addEventListener('change', listener_change);
  el.removeEventListener('change', listener_change);
  el.addEventListener('change', event => { const typed: CelRiftEventFor<'celrift-animated-carousel', 'change'> = event; void typed; });
  el.addEventListener('keydown', event => { const key: string = event.key; void key; });
}

const slider=document.createElement('celrift-range-slider');
slider.addEventListener('change',e=>{const low: number=e.detail.low;void low;
  // @ts-expect-error range payload is not a string value
  const invalid: string=e.detail.value;
  void invalid;
});
document.createElement('celrift-pagination').addEventListener('change',e=>{const page: number=e.detail.page;void page;});
document.createElement('celrift-tag-input').addEventListener('change',e=>{const tags: string[]=e.detail.tags;void tags;});
const fx=window.CelRiftFX;
if(fx){const spring: CelRiftSpring=new fx.Spring(1,300,20);spring.to=0;spring.step(.016);fx.tune.theme='Manga Ink';fx.applyTune();fx.sfx('don',10,10,{size:80});fx.burst(0,0,{r:40});const effect=fx.add(.3,(progress,elapsed)=>{void [progress,elapsed];});effect.dead=true;
// @ts-expect-error unsupported theme
fx.tune.theme='unknown';
// @ts-expect-error invalid effect options
fx.burst(0,0,{r:'large'});
}
