# Grain overlay

The grain is the `.ink-grain` layer in `app/globals.css`. It uses the generated `public/textures/grain.png` asset, repeated over the shader and composited with `multiply` for a sharper print-like finish.

Change these variables in `ThemeCanvas`:

```tsx
"--grain-opacity": "0.22", // 0 removes it; 0.08 is subtle; 0.30 is heavy
"--grain-size": "512px",    // smaller values repeat the texture more often
```

The overlay uses `mix-blend-mode: multiply` to keep the grain crisp on white while preserving the red fluid colors. For a softer effect, change the blend mode to `soft-light`; for a quieter texture, lower the opacity.
