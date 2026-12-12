# Theming and customization

CelRift-UI uses CSS custom properties for component styles and a shared canvas palette for effects. These are separate layers: changing a CSS property on one component does not automatically recolor all canvas effects.

## Common tokens

| Token | Role |
| --- | --- |
| --celrift-card | Paper or control surface |
| --celrift-ink | Ink and text color |
| --celrift-dim | Muted text |
| --celrift-soft | Soft shadow color |
| --celrift-pri | Primary color |
| --celrift-acc | Accent |
| --celrift-r | Corner radius |
| --celrift-bw | Border width |
| --celrift-sh | Shadow geometry |

The engine supplies defaults; not every control uses every token. Component-specific properties include slider and progress widths. Inspect the individual guide before setting dimensions.

~~~css
celrift-button {
  --celrift-ink: #1d1a4a;
  --celrift-card: #fff;
  --celrift-acc: #ff5fa8;
}
celrift-slider {
  --celrift-slider-width: 230px;
}
~~~

The [button guide](../button/README.md) documents its exposed button part. Do not assume shadow DOM internals are stable styling hooks.

## Shared theme configuration

After loading a component script, use the global tuning API.

~~~js
const fx = window.CelRiftFX;
fx.tune.theme = 'Manga Ink';
fx.tune.accent = '#d9469e';
fx.tune.fxScale = 0.7;
fx.tune.stiffness = 1;
fx.applyTune();
~~~

Classic Paper is the default; Manga Ink is the alternate branch in applyTune. Changing the global theme updates root properties and palette and clears baked lettering. The gallery also exposes animation cadence and effect scale controls. Global settings apply across components sharing an engine.

## Accessibility and visual review

Use meaningful labels and focus indicators regardless of accent choice. Check contrast against actual backgrounds and disabled states; arbitrary themes are not certified. Respect reduced-motion and forced-colors preferences; avoid overriding the system through application styling. Test narrow containers because effects may extend outside their host and be clipped by overflow. See [verification guide](VERIFICATION.md) and [compatibility](COMPATIBILITY.md).
