"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioTheme } from "./theme";

type InkIntensity = "subtle" | "medium" | "strong";

type InkBackgroundProps = {
  colors?: [string, string];
  background?: string;
  intensity?: InkIntensity;
  speed?: number;
  count?: number;
  revealed?: boolean;
  scrollBoost?: number;
  scrollBoostDuration?: number;
  className?: string;
};

const DEFAULT_COLORS: [string, string] = [
  portfolioTheme.inkColor1,
  portfolioTheme.inkColor2,
];

const GRAIN_SRC = "/textures/grain.png";

export const notifyInkScroll = () => {
  window.dispatchEvent(new Event("portfolio:scroll"));
};

const cubicBezier = (x1: number, y1: number, x2: number, y2: number) => {
  const sampleCurve = (t: number, a: number, b: number) => {
    const inverse = 1 - t;

    return 3 * inverse * inverse * t * a + 3 * inverse * t * t * b + t * t * t;
  };

  return (progress: number) => {
    const x = Math.min(1, Math.max(0, progress));
    let t = x;

    for (let i = 0; i < 8; i++) {
      const currentX = sampleCurve(t, x1, x2);
      const error = currentX - x;

      if (Math.abs(error) < 0.00001) break;

      const derivative =
        3 * (1 - t) * (1 - t) * x1 +
        6 * (1 - t) * t * (x2 - x1) +
        3 * t * t * (1 - x2);

      if (Math.abs(derivative) < 0.00001) break;

      t = Math.min(1, Math.max(0, t - error / derivative));
    }

    return sampleCurve(t, y1, y2);
  };
};

const vertexShader = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`;

const fragmentShader = `#version 300 es
precision highp float;
#ifdef MOBILE
#define FBM_STEPS 4
#else
#define FBM_STEPS 6
#endif
out vec4 outColor;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_background;
uniform float u_strength;
uniform float u_cloud_count;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + 1.0), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;

  for (int i = 0; i < FBM_STEPS; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }

  return value;
}

vec2 flow(vec2 p, float t) {
  float a = fbm(p * 0.72 + vec2(t * 0.035, -t * 0.018));
  float b = fbm(p * 0.72 + vec2(-t * 0.022, t * 0.031) + 19.4);
  return vec2(a, b) * 2.0 - 1.0;
}

float plume(vec2 p, vec2 center, float scale, float t, float seed) {
  vec2 local = (p - center) / scale;
  local += flow(local * 1.35 + seed, t * 0.8 + seed) * 0.38;

  float radius = length(local);
  float folds = fbm(local * 2.35 + vec2(t * 0.045, -t * 0.025) + seed);

  float tendrils =
    sin(atan(local.y, local.x) * 5.0 + folds * 5.5 - t * 0.22 + seed) * 0.075;

  return smoothstep(1.02, 0.16, radius + tendrils - (folds - 0.5) * 0.48);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = (uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
  float t = u_time;

  vec2 drift = flow(p * 0.8, t * 0.55) * 0.11;
  p += drift;

  float farInk = 0.0;

#ifdef MOBILE

  // Cloud 1: Top-middle left.
  farInk += plume(
    p,
    vec2(-0.18 + sin(t * 0.07) * 0.06, 0.24 + cos(t * 0.05) * 0.06),
    0.78, t * 0.65, 2.0
  ) * 0.42 * step(0.5, u_cloud_count);

#else

  farInk += plume(
    p,
    vec2(-0.38 + sin(t * 0.07) * 0.08, 0.18 + cos(t * 0.05) * 0.12),
    0.78, t * 0.65, 2.0
  ) * 0.42 * step(0.5, u_cloud_count);

  farInk += plume(
    p,
    vec2(0.4 + cos(t * 0.045) * 0.12, -0.08 + sin(t * 0.06) * 0.08),
    0.74, t * 0.6, 8.0
  ) * 0.38 * step(1.5, u_cloud_count);

#endif

  float nearInk = 0.0;

#ifdef MOBILE

  // Cloud 2: Bottom-middle right.
  nearInk += plume(
    p,
    vec2(0.18 + cos(t * 0.08) * 0.06, -0.24 + sin(t * 0.1) * 0.06),
    0.52, t * 0.92, 23.0
  ) * 0.82 * step(1.5, u_cloud_count);

#else

  nearInk += plume(
    p,
    vec2(-0.44 + sin(t * 0.11) * 0.18, -0.18 + cos(t * 0.09) * 0.13),
    0.48, t, 13.0
  ) * 0.9 * step(2.5, u_cloud_count);

  nearInk += plume(
    p,
    vec2(0.3 + cos(t * 0.08) * 0.2, 0.27 + sin(t * 0.1) * 0.16),
    0.52, t * 0.92, 23.0
  ) * 0.82 * step(3.5, u_cloud_count);

  nearInk += plume(
    p,
    vec2(0.03 + sin(t * 0.065) * 0.25, -0.46 + cos(t * 0.08) * 0.1),
    0.43, t * 1.08, 31.0
  ) * 0.7 * step(4.5, u_cloud_count);

#endif

  float detail = fbm(p * 4.2 + flow(p * 1.2, t * 0.7) * 1.3 + t * 0.025);

  float ink = clamp(
    (farInk * 0.7 + nearInk * 0.68) * (0.86 + detail * 0.22) * u_strength,
    0.0,
    0.92
  );

  float colorMix = clamp(0.35 + detail * 0.65 + nearInk * 0.16, 0.0, 1.0);

  vec3 inkColor = mix(u_color_a, u_color_b, colorMix);
  vec3 paper = u_background;
  vec3 result = mix(paper, inkColor, ink);

  outColor = vec4(result, 1.0);
}
`;

const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "");

  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((x) => x + x)
          .join("")
      : value;

  return [0, 2, 4].map(
    (index) => parseInt(normalized.slice(index, index + 2), 16) / 255,
  );
};

const compile = (
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
  checkStatus = true,
) => {
  const shader = gl.createShader(type);

  if (!shader) return null;

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  // Firefox can expose KHR_parallel_shader_compile. In that case, querying
  // COMPILE_STATUS here would synchronously wait for the expensive shader
  // compilation and undo the point of the extension.
  if (checkStatus && !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }

  return shader;
};

export const InkBackground = ({
  colors = DEFAULT_COLORS,
  background = portfolioTheme.surface,
  intensity = "medium",
  speed = 1,
  count = 5,
  revealed = true,
  scrollBoost = 0.55,
  scrollBoostDuration = 700,
  className = "",
}: InkBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasRendered, setHasRendered] = useState(false);
  const [grainLoaded, setGrainLoaded] = useState(false);

  // Preload and decode the grain texture.
  useEffect(() => {
    let cancelled = false;
    const img = new Image();

    const markLoaded = () => {
      if (!cancelled) setGrainLoaded(true);
    };

    img.src = GRAIN_SRC;
    img.decode().then(markLoaded).catch(markLoaded);

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    let compileFrame = 0;
    let runtimeCleanup: (() => void) | undefined;
    let initializationCleanup: (() => void) | undefined;
    const canvas = canvasRef.current;

    if (!canvas) return;

    // Firefox can spend several seconds compiling this intentionally detailed
    // fragment shader when compilation is queried synchronously. Chrome and
    // every other browser retain the existing path exactly as-is.
    const isFirefox = /Firefox\//.test(navigator.userAgent);

    const initializeWebGL = () => {
      const gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      });

      if (!gl || disposed) return;

      const parallelCompile = isFirefox
        ? gl.getExtension("KHR_parallel_shader_compile")
        : null;

    // Treat tablets and mobile devices as compact screens.
    const isCompact = window.matchMedia("(max-width: 1024px)").matches;

    const shaderSource = isCompact
      ? fragmentShader.replace(
          "#version 300 es",
          "#version 300 es\n#define MOBILE",
        )
      : fragmentShader;

    const vertex = compile(
      gl,
      gl.VERTEX_SHADER,
      vertexShader,
      !parallelCompile,
    );
    const fragment = compile(
      gl,
      gl.FRAGMENT_SHADER,
      shaderSource,
      !parallelCompile,
    );

    if (!vertex || !fragment) return;

    const program = gl.createProgram();

    if (!program) return;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);

    const initialize = () => {
      if (disposed) return;

      // Do not ask Firefox for compile/link status until the driver reports
      // that its parallel work is complete. That keeps the main thread
      // responsive while preserving the exact shader source and output.
      if (
        parallelCompile &&
        !gl.getProgramParameter(
          program,
          parallelCompile.COMPLETION_STATUS_KHR,
        )
      ) {
        compileFrame = requestAnimationFrame(initialize);
        return;
      }

      if (
        !gl.getProgramParameter(program, gl.LINK_STATUS) ||
        (parallelCompile &&
          (!gl.getShaderParameter(vertex, gl.COMPILE_STATUS) ||
            !gl.getShaderParameter(fragment, gl.COMPILE_STATUS)))
      ) {
        return;
      }

      const buffer = gl.createBuffer();

      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW,
      );

      gl.useProgram(program);

      const position = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const resolution = gl.getUniformLocation(program, "u_resolution");
      const time = gl.getUniformLocation(program, "u_time");
      const colorA = gl.getUniformLocation(program, "u_color_a");
      const colorB = gl.getUniformLocation(program, "u_color_b");
      const backgroundColor = gl.getUniformLocation(program, "u_background");
      const strength = gl.getUniformLocation(program, "u_strength");
      const cloudCount = gl.getUniformLocation(program, "u_cloud_count");

      gl.uniform3fv(colorA, hexToRgb(colors[0]));
      gl.uniform3fv(colorB, hexToRgb(colors[1]));
      gl.uniform3fv(backgroundColor, hexToRgb(background));

      gl.uniform1f(
        strength,
        intensity === "subtle" ? 0.68 : intensity === "strong" ? 1.18 : 1,
      );

    // Always render exactly 2 clouds on compact screens.
      gl.uniform1f(cloudCount, isCompact ? 2 : Math.min(5, Math.max(1, count)));

    // Bound shader work on high-density displays.
      const maxPixels = isCompact ? 560_000 : 1_600_000;

      const resize = () => {
      const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
      const viewportHeight =
        window.visualViewport?.height ?? window.innerHeight;

      const pixelBudgetRatio = Math.sqrt(
        maxPixels / (viewportWidth * viewportHeight),
      );

      const ratio = isCompact
        ? Math.min(window.devicePixelRatio || 1, 1)
        : Math.min(window.devicePixelRatio || 1, pixelBudgetRatio, 1.5);

      canvas.width = Math.max(1, Math.floor(viewportWidth * ratio));
      canvas.height = Math.max(1, Math.floor(viewportHeight * ratio));

      gl.viewport(0, 0, canvas.width, canvas.height);
      };

      resize();
      window.addEventListener("resize", resize, { passive: true });

      let scrollBurstStarted = -Infinity;
      let isScrolling = false;
      let scrollEndTimeout: ReturnType<typeof setTimeout>;

      const handlePortfolioScroll = () => {
      if (!isScrolling) {
        scrollBurstStarted = performance.now();
        isScrolling = true;
      }

      clearTimeout(scrollEndTimeout);

      scrollEndTimeout = setTimeout(() => {
        isScrolling = false;
      }, 120);
      };

    // Scroll boost works on desktop, tablets, and mobile.
      window.addEventListener("portfolio:scroll", handlePortfolioScroll);
      window.addEventListener("scroll", handlePortfolioScroll, {
        passive: true,
      });

      let frame = 0;
      let lastFrame = performance.now();
      let lastRender = 0;
      let animationTime = 0;
      let elapsed = 0;
      let hasPainted = false;

      const animationDuration = 3;
      const easing = cubicBezier(0.16, 1, 0.3, 1);

      const draw = (now: number) => {
      if (isCompact && now - lastRender < 1000 / 45) {
        frame = requestAnimationFrame(draw);
        return;
      }

      const delta = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));

      lastFrame = now;
      lastRender = now;
      elapsed += delta;

      const burstProgress = Math.min(
        1,
        Math.max(0, (now - scrollBurstStarted) / scrollBoostDuration),
      );

      const burstEnvelope =
        burstProgress < 1 ? Math.sin(burstProgress * Math.PI) : 0;

      const progress = Math.min(1, elapsed / animationDuration);
      const easedProgress = easing(progress);

      const initialBoost = 2.5 - 1.5 * easedProgress;

      animationTime +=
        delta * speed * initialBoost * (1 + scrollBoost * burstEnvelope);

      gl.uniform2f(resolution, canvas.width, canvas.height);
      gl.uniform1f(time, animationTime);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!hasPainted) {
        hasPainted = true;
        setHasRendered(true);
      }

      frame = requestAnimationFrame(draw);
      };

      frame = requestAnimationFrame(draw);

      runtimeCleanup = () => {
        cancelAnimationFrame(frame);
        clearTimeout(scrollEndTimeout);
        window.removeEventListener("resize", resize);
        window.removeEventListener("portfolio:scroll", handlePortfolioScroll);
        window.removeEventListener("scroll", handlePortfolioScroll);
        gl.deleteBuffer(buffer);
      };
    };

    initialize();

    initializationCleanup = () => {
      disposed = true;
      cancelAnimationFrame(compileFrame);
      runtimeCleanup?.();
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
    };

    let idleCallback = 0;
    if (isFirefox && "requestIdleCallback" in window) {
      idleCallback = window.requestIdleCallback(initializeWebGL);
    } else {
      initializeWebGL();
    }

    return () => {
      disposed = true;
      if (idleCallback) window.cancelIdleCallback(idleCallback);
      initializationCleanup?.();
    };
  }, [
    background,
    colors,
    count,
    intensity,
    scrollBoost,
    scrollBoostDuration,
    speed,
  ]);

  return (
    <div
      aria-hidden="true"
      className={`ink-background ${revealed ? "is-revealed" : ""} ${className}`}
    >
      <canvas ref={canvasRef} className="ink-fluid-canvas" />
      <div className="ink-soft-focus" />
      {revealed && hasRendered && grainLoaded && <div className="ink-grain" />}
    </div>
  );
};
