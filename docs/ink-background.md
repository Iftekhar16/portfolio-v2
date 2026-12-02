# Ink background

The portfolio background is rendered by `components/shared/ink-background.tsx`; it is a local WebGL2 fragment-shader recreation and does not install or depend on the shadcn component. The shader keeps one canvas mounted while scrolling, so its animation clock continues instead of restarting.

```tsx
<InkBackground
  colors={["#c45850", "#a9443f"]}
  count={5}
  intensity="medium"
  speed={1}
/>
```

- `colors`: plume colors. Any CSS color or CSS variable works.
- `count`: 1–5 fluid fields. More fields cost more GPU time.
- `intensity`: `subtle`, `medium`, or `strong`.
- `speed`: animation multiplier. `0.6` is slower; `1.5` is faster.

The shader combines animated domain-warped fractal noise, moving fields, and layered depth. The fluid is generated per pixel on the GPU; it is not made from DOM elements. The final blur and PNG grain layers are separate from the shader.

The initial reveal is controlled by `ThemeCanvas`: the page renders normally with grain visible, while the WebGL canvas starts at opacity `0`. After the browser load signal, the clouds fade to opacity `1` over `500ms`; content is released immediately after that transition.

To change the portfolio palette, edit the variables in `ThemeCanvas`: `--bg` is the surface, `--ink` is the main white text, `--deep` is the slightly warm white secondary text, and `--ink-color-1` / `--ink-color-2` are the red ink colors.

The final softness is controlled with `--ink-overlay-blur`. The shader also uses separate near/far blur behavior to preserve depth.
