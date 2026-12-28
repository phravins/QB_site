/*
 * Draws the moving silk behind the hero, the feature panels and the closing band.
 *
 * One small WebGL canvas, never added to the page, draws each piece of silk that is on
 * screen and copies it into that piece's own canvas. The colours come from the --silk-*
 * variables in global.css, read again when the theme changes. Nothing runs off screen or
 * in a hidden tab, and with reduced motion each piece is drawn once and left still.
 * Without WebGL the CSS gradient underneath stays.
 */
const VERTEX = "attribute vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }";

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec3 c1, c2, c3, c4;
void main() {
  vec2 p = gl_FragCoord.xy / size.y * 1.5;
  for (float i = 1.0; i < 5.0; i++) {
    p.x += 0.55 / i * cos(i * 1.9 * p.y + time);
    p.y += 0.45 / i * cos(i * 1.6 * p.x + time * 0.8);
  }
  float fold = 0.5 + 0.5 * sin(p.x * 1.4 + p.y * 2.1);
  float drift = 0.5 + 0.5 * sin(p.y * 1.5 - p.x * 0.6 - time * 0.4);
  float sheen = pow(0.5 + 0.5 * sin(p.x * 2.6 + p.y * 1.2 + time * 0.5), 7.0);
  vec3 colour = mix(c1, c2, smoothstep(0.05, 0.95, fold));
  colour = mix(colour, c3, drift * 0.65);
  colour = mix(colour, c4, sheen * 0.6);
  gl_FragColor = vec4(colour, 1.0);
}`;

interface Silk {
  canvas: HTMLCanvasElement;
  paint: CanvasRenderingContext2D;
  colours: number[][];
  /** Each piece starts at a different moment, so no two look alike. */
  offset: number;
  visible: boolean;
}

const FRAME = 1000 / 30;
const MAX_WIDTH = 700;

const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const source = document.createElement("canvas");
const gl = source.getContext("webgl", { antialias: false, depth: false, preserveDrawingBuffer: true });

let uniforms: Record<string, WebGLUniformLocation | null> | null = null;

function prepare(): boolean {
  if (!gl) return false;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader || !program) return false;
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  if (!program) return false;
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);
  // One triangle that covers the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  uniforms = Object.fromEntries(["size", "time", "c1", "c2", "c3", "c4"].map((name) => [name, gl.getUniformLocation(program, name)]));
  return true;
}

/** "#0ba5ec" as three numbers from 0 to 1. */
const rgb = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255 || 0);

function readColours(silk: Silk) {
  const { canvas, paint } = silk;
  const style = getComputedStyle(canvas);
  silk.colours = [1, 2, 3, 4].map((n) => {
    // The build may shorten a colour (#ffffff to #fff); the canvas always hands it back in full.
    paint.fillStyle = style.getPropertyValue(`--silk-${n}`).trim();
    return rgb(String(paint.fillStyle));
  });
}

function draw(silk: Silk, now: number) {
  const { canvas, paint, colours } = silk;
  if (!gl || !uniforms || gl.isContextLost() || canvas.width === 0 || canvas.height === 0) return;
  if (source.width !== canvas.width || source.height !== canvas.height) {
    source.width = canvas.width;
    source.height = canvas.height;
    gl.viewport(0, 0, source.width, source.height);
  }
  gl.uniform2f(uniforms.size, source.width, source.height);
  gl.uniform1f(uniforms.time, now / 5000 + silk.offset);
  colours.forEach(([r, g, b], n) => gl.uniform3f(uniforms![`c${n + 1}`], r, g, b));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  paint.drawImage(source, 0, 0);
}

const silks: Silk[] = [...document.querySelectorAll<HTMLCanvasElement>("[data-silk]")].flatMap((canvas, n) => {
  const paint = canvas.getContext("2d");
  return paint ? [{ canvas, paint, colours: [], offset: n * 7.3, visible: false }] : [];
});

let running = 0;
let last = 0;

function frame(now: number) {
  running = 0;
  if (now - last >= FRAME - 2) {
    last = now;
    silks.forEach((silk) => silk.visible && draw(silk, now));
  }
  start();
}

function start() {
  if (running || still.matches || document.hidden || !silks.some((silk) => silk.visible)) return;
  running = requestAnimationFrame(frame);
}

/** One frame straight away: after a resize, a theme change, or with reduced motion. */
function redraw() {
  silks.forEach((silk) => silk.visible && draw(silk, still.matches ? 0 : performance.now()));
}

if (silks.length > 0 && prepare()) {
  const resize = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      const canvas = target as HTMLCanvasElement;
      const scale = Math.min(0.5, MAX_WIDTH / (contentRect.width || 1));
      canvas.width = Math.round(contentRect.width * scale);
      canvas.height = Math.round(contentRect.height * scale);
    }
    redraw();
  });

  const watch = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const silk = silks.find((item) => item.canvas === entry.target);
      if (silk) silk.visible = entry.isIntersecting;
    }
    redraw();
    start();
  }, { rootMargin: "80px" });

  silks.forEach((silk) => {
    readColours(silk);
    resize.observe(silk.canvas);
    watch.observe(silk.canvas);
  });

  new MutationObserver(() => {
    silks.forEach(readColours);
    redraw();
  }).observe(document.documentElement, { attributeFilter: ["data-theme"] });

  document.addEventListener("visibilitychange", start);
  still.addEventListener("change", () => {
    redraw();
    start();
  });
  source.addEventListener("webglcontextlost", (event) => event.preventDefault());
  source.addEventListener("webglcontextrestored", () => {
    if (prepare()) redraw();
  });
}

export {}; // Keeps these names private to this file.
