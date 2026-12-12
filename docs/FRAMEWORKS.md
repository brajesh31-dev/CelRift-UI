# Framework integration

CelRift-UI registers native browser custom elements; the full entry shares one CelRiftFX engine and individual subpaths register standalone controls. The package is still private. The framework suite installs an ephemeral locally packed tarball, not a published npm release. No runtime framework dependencies are added to CelRift-UI.

## Supported integration paths under test

| Consumer | Integration | Verification |
| --- | --- | --- |
| Vanilla / Vite | Native element properties and events | Production build and browser |
| React 19 | JSX, typed refs, effect cleanup | Strict TypeScript, build and browser |
| Vue 3 | Render function, mount/unmount hooks | Production build and browser |
| Svelte 5 | Native markup and onMount | Production build and browser |
| Angular 19 | Standalone component, CUSTOM_ELEMENTS_SCHEMA, lifecycle hooks | JIT browser consumer build |
| Lit 3 | Native elements, firstUpdated/disconnect | Production build and browser |

The test checks the slider, pagination and tag-input in each consumer, including keyboard input, custom-event payloads, array-valued properties and listener removal on unmount, in both motion modes. See the [test fixture](../tools/check-frameworks.py) and the Framework consumer builds workflow for actual results. Framework versions are pinned in the test fixture, not dependencies of the runtime library.

## React 19

~~~tsx
import 'celrift-ui/pagination';
import {useEffect,useRef} from 'react';
import type {CelRiftPaginationElement} from 'celrift-ui/pagination';

function Pagination() {
  const ref=useRef<CelRiftPaginationElement | null>(null);
  useEffect(()=>{
    const el=ref.current;
    if(!el)return;
    el.setAttribute('total','5');
    const onPage=(event:CustomEvent<{page:number}>)=>console.log(event.detail.page);
    el.addEventListener('change',onPage);
    return()=>el.removeEventListener('change',onPage);
  },[]);
  return <celrift-pagination ref={ref}/>;
}
~~~

For JSX, declare the tags used by your application in a local React module augmentation. The verified fixture includes a scoped example that uses React's `DetailedHTMLProps<HTMLAttributes<T>, T>` with the exported native element type. Do not apply a catch-all JSX index signature that suppresses unrelated type errors.

## Vue

Use a template ref with `onMounted` and `onBeforeUnmount`, or use `h('celrift-pagination', ...)` as in the fixture. For SFC templates, configure the Vue compiler to recognize the `celrift-` prefix using `isCustomElement`. Register modules before mounting. Read-only properties such as pagination.total must be configured via setAttribute, not a framework property assignment; React 19 and Vue can choose a property binding when a matching DOM property exists. For structured values such as tag arrays, assign the element's property rather than passing a JSON-looking string accidentally.

## Svelte

Use native custom-element markup and `bind:this`. In `onMount`, attach DOM listeners and return the corresponding cleanup callback. In TypeScript, annotate the bound reference with the exported element interface. Use `customElements.whenDefined` if registration is asynchronous.

## Angular

Import the browser registration in a browser entry. A standalone Angular component can use `CUSTOM_ELEMENTS_SCHEMA` for dashed custom-element tags. Access the native instance in `ngAfterViewInit` and detach listeners in `ngOnDestroy`. The fixture checks a JIT standalone consumer, not an Angular CLI AOT or Angular Universal application.

## Lit

Render native tags using Lit's HTML template syntax. Assign array-valued properties directly or use property bindings such as `.tags=${tags}`. Attach listeners after the first render and remove them when disconnected. On reconnection, reattach exactly once.

## Server rendering and hydration

The registration module is browser-only. React and Vue SSR fixtures verify inert custom-element markup and a client-only import guard in Node. In an SSR application, register the library in a client lifecycle; do not import the runtime at server module scope. For example:

~~~js
if (typeof window !== 'undefined') {
  await import('celrift-ui/pagination');
  await customElements.whenDefined('celrift-pagination');
}
~~~

This is not a claim that every hydration strategy is compatible. Next.js, Nuxt, Astro, Angular Universal and SvelteKit require separate full application builds and hydration tests before claiming tested support.

## TypeScript and event ownership

The native element declarations cover all 60 component tags. Framework-specific JSX/template checking may need consumer-side augmentation. See [TypeScript API](TYPESCRIPT-API.md) and [integration](INTEGRATION.md) for the typed contract. Native event handlers and state belong to the application; do not rely on private shadow DOM selectors or visual effects as indicators of backend success.

## Reproduce the verification

Use a local checkout, Node/npm, Python and Playwright Chromium. Run the framework workflow command `python tools/check-frameworks.py`. It creates a temporary app, compiles, builds and serves it on loopback, then cleans up. Browser network access outside that server is blocked during verification; dependency installation requires package access. No package is published.
