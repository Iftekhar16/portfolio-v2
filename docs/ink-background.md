# Ink background

The portfolio background is rendered by `components/shared/ink-background.tsx`; it is a local WebGL2 fragment-shader recreation and does not install or depend on the shadcn component. The shader keeps one canvas mounted while scrolling, so its animation clock continues instead of restarting.

```tsx
<InkBackground
  colors={["#c45850", "#a9443f"]}
  count={5}
  intensity="medium"
  speed={1}
  scrollBoost={0.55}
  scrollBoostDuration={700}
/>
```

- `colors`: plume colors. Any CSS color or CSS variable works.
- `count`: 1–5 fluid fields. More fields cost more GPU time.
- `intensity`: `subtle`, `medium`, or `strong`.
- `speed`: animation multiplier. `0.6` is slower; `1.5` is faster.
- `scrollBoost`: extra speed at the peak of a desktop scroll gesture. `0.55` means 55% faster.
- `scrollBoostDuration`: length of the smooth speed-up/slow-down burst in milliseconds. `700` is about 0.7 seconds.

The shader combines animated domain-warped fractal noise, moving fields, and layered depth. The fluid is generated per pixel on the GPU; it is not made from DOM elements. The final blur and PNG grain layers are separate from the shader.

Scroll interaction only listens to fine-pointer devices, so touch scrolling does not add a desktop-style speed burst. To make scrolling more dramatic, increase `scrollBoost`; to make it shorter or longer, change `scrollBoostDuration`.

The initial reveal is controlled by `ThemeCanvas`: the page renders normally with grain visible, while the WebGL canvas starts at opacity `0`. After the browser load signal, the clouds fade to opacity `1` over `500ms`; content is released immediately after that transition.

To change the portfolio palette, edit `components/shared/theme.ts`. `surface` controls both the page background and the shader’s base color behind the clouds. `ink` is the primary text color, `deep` is the secondary text color, `primary` is the accent/scrollbar color, and `inkColor1` / `inkColor2` are the WebGL cloud colors. The tokens are injected once at the document root and reused by the whole app.

The final softness is controlled with `--ink-overlay-blur`. The shader also uses separate near/far blur behavior to preserve depth.
