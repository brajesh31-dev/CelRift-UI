# Framework integration

CelRift-UI registers custom elements in a browser. The full entry shares one engine; individual package subpaths register standalone elements. The test fixture builds Vite, React, Vue and Svelte consumers from a local npm tarball and verifies slider registration, initial state, keyboard interaction and native input events in Chromium. See the Framework consumer builds workflow for exact results.

## Browser-only imports

~~~js
import 'celrift-ui/slider'
~~~

The above package import is for a local installed tarball until npm publication. Use the actual custom element in your markup and attach standard DOM event listeners. Framework-specific wrappers are not required for this example.

For React use a DOM ref and effect cleanup when listening to custom events. Vue can use a template ref and mount/unmount hooks. Svelte can use bind:this and onMount. In an SSR framework, load browser-only modules in a client lifecycle or a guarded dynamic import rather than during server execution. Angular, Next.js, Nuxt and Astro require their own consumer verification before claiming compatibility. No server rendering of the browser module is supported.

The TypeScript declaration files cover the selected public properties and methods. Framework JSX and event-detail typing may need additional adapters.

See [integration](INTEGRATION.md) and [compatibility](COMPATIBILITY.md).
