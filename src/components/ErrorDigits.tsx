"use client";

import { useEffect, useRef } from "react";
import { clamp, createFishSchool } from "./404-fish";

const agnlNotFoundWaterClasses = "block w-full h-full touch-none";

const agnlNotFoundFoodClasses = "absolute inset-0 w-full h-full pointer-events-none";

const tick = 1 / 120;

const vertexSource = `
  attribute vec2 position;
  varying vec2 uv;
  void main() {
    uv = vec2(position.x, -position.y) * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentSource = `
  precision highp float;
  varying vec2 uv;
  uniform sampler2D artwork;
  uniform sampler2D surface;
  uniform sampler2D fishLayer;
  uniform vec2 viewport;
  uniform vec2 imageScale;
  uniform vec2 grid;
  void main() {
    vec2 fieldUV = (uv * (grid - 1.0) + 0.5) / grid;
    vec2 slope = (texture2D(surface, fieldUV).rg * 255.0 - 128.0) / 127.0;
    vec2 refracted = uv - slope * 24.0 / viewport;
    vec3 ink = texture2D(artwork, (refracted - 0.5) * imageScale + 0.5).rgb;
    vec4 fish = texture2D(fishLayer, vec2(refracted.x, 1.0 - refracted.y));
    // Keep the lettering in front of the fish, but refract both together.
    float paper = smoothstep(0.48, 0.95, ink.r);
    ink += paper * (fish.rgb - ink * fish.a);
    // Directional highlights and shadows reveal ripples even on blank paper.
    float light = dot(slope, vec2(-0.14, -0.2));
    gl_FragColor = vec4(ink + light, 1.0);
  }
`;

function makeProgram(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) { gl.deleteProgram(program); return; }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }

  return program;
}

function mountWater(canvas: HTMLCanvasElement, foodCanvas: HTMLCanvasElement, artwork: HTMLImageElement) {
  const foodLayer = foodCanvas.getContext("2d");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
  if (!gl) return;
  const waterShader = makeProgram(gl, vertexSource, fragmentSource);
  if (!waterShader) return;
  const program = waterShader;
  const fishShader = makeProgram(gl, `
    attribute vec2 joint;
    attribute vec4 tint;
    uniform vec2 size;
    varying vec4 color;
    void main() {
      gl_Position = vec4((joint / size * 2.0 - 1.0) * vec2(1.0, -1.0), 0.0, 1.0);
      color = tint;
    }`, `
    precision mediump float;
    varying vec4 color;
    void main() { gl_FragColor = color; }`);
  if (!fishShader) { gl.deleteProgram(program); return; }
  const fishProgram = fishShader;
  let viewWidth = 0, viewHeight = 0;
  const school = createFishSchool((x, y) => {
    if (!motion.matches) addPressure(x / viewWidth * (columns - 1), y / viewHeight * (rows - 1), 0.8, 2.5);
  });
  const fishBuffer = gl.createBuffer();
  const fishTarget = gl.createFramebuffer();
  const joint = gl.getAttribLocation(fishProgram, "joint");
  const tint = gl.getAttribLocation(fishProgram, "tint");
  gl.bindBuffer(gl.ARRAY_BUFFER, fishBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, school.vertices.byteLength, gl.DYNAMIC_DRAW);
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  function bindTexture(unit: number, name: string) {
    const context = gl!;
    const texture = context.createTexture();
    context.activeTexture(context.TEXTURE0 + unit);
    context.bindTexture(context.TEXTURE_2D, texture);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MIN_FILTER, context.LINEAR);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_MAG_FILTER, context.LINEAR);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_S, context.CLAMP_TO_EDGE);
    context.texParameteri(context.TEXTURE_2D, context.TEXTURE_WRAP_T, context.CLAMP_TO_EDGE);
    context.uniform1i(context.getUniformLocation(program, name), unit);
    return texture;
  }
  const picture = bindTexture(0, "artwork");
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, artwork);
  const fishTexture = bindTexture(2, "fishLayer");
  const surface = bindTexture(1, "surface");
  let columns = 0;
  let rows = 0;
  let slopes = new Uint8Array(0);
  let level = new Float32Array(0);
  let previous = new Float32Array(0);

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    reset();
    // Bound both pixel fill and physics work independently of device density.
    const pixelRatio = Math.min(devicePixelRatio, 2, Math.sqrt(2_073_600 / (width * height)));
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    viewWidth = width;
    viewHeight = height;
    foodCanvas.width = canvas.width;
    foodCanvas.height = canvas.height;
    foodLayer?.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    const cell = Math.max(7, Math.max(width, height) / 180);
    columns = Math.max(3, Math.round(width / cell) + 1);
    rows = Math.max(3, Math.round(height / cell) + 1);
    level = new Float32Array(columns * rows);
    previous = new Float32Array(columns * rows);
    slopes = new Uint8Array(columns * rows * 4).fill(128);
    const fit = Math.min(width / artwork.naturalWidth, height / artwork.naturalHeight);
    const context = gl!;
    school.resize(width, height);
    context.useProgram(fishProgram);
    context.uniform2f(context.getUniformLocation(fishProgram, "size"), width, height);
    context.useProgram(program);
    context.activeTexture(context.TEXTURE2);
    context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, canvas.width, canvas.height, 0, context.RGBA, context.UNSIGNED_BYTE, null);
    context.bindFramebuffer(context.FRAMEBUFFER, fishTarget);
    context.framebufferTexture2D(context.FRAMEBUFFER, context.COLOR_ATTACHMENT0, context.TEXTURE_2D, fishTexture, 0);
    context.bindFramebuffer(context.FRAMEBUFFER, null);
    context.activeTexture(context.TEXTURE1);
    context.viewport(0, 0, canvas.width, canvas.height);
    context.uniform2f(context.getUniformLocation(program, "viewport"), width, height);
    context.uniform2f(context.getUniformLocation(program, "grid"), columns, rows);
    context.uniform2f(context.getUniformLocation(program, "imageScale"),
      width / (artwork.naturalWidth * fit), height / (artwork.naturalHeight * fit));
    context.texImage2D(context.TEXTURE_2D, 0, context.RGBA, columns, rows, 0, context.RGBA, context.UNSIGNED_BYTE, slopes);
    resume();
  }
  function advance() {
    let energy = 0;
    for (let y = 1; y < rows - 1; y++) {
      for (let i = y * columns + 1; i < (y + 1) * columns - 1; i++) {
        const h = level[i];
        const curvature = level[i - 1] + level[i + 1] + level[i - columns] + level[i + columns] - 4 * h;
        const velocity = (h - previous[i]) * 0.975 + curvature * 0.19;
        previous[i] = h + velocity;
        energy = Math.max(energy, Math.abs(velocity), Math.abs(h) * 0.1);
      }
    }
    [previous, level] = [level, previous];
    return energy;
  }

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let lastPoint: { x: number; y: number } | null = null;
  let fishPointer: { x: number; y: number } | null = null;
  let frame = 0;
  let lastTime = 0;
  let remainder = 0;
  let waveActive = false;
  let hadFood = false;
  function floatPellets(dt: number) {
    const pellets = [...school.pellets];
    const waveVelocityScale = 0.28;
    const waveGradientScale = 18;
    const buoyancy = 7.5;
    const waterResistance = 2.8;

    for (const p of pellets) {
      const col = Math.max(1, Math.min(columns - 2, Math.round(p.x / viewWidth * (columns - 1))));
      const row = Math.max(1, Math.min(rows - 2, Math.round(p.y / viewHeight * (rows - 1))));
      const i = row * columns + col;
      p.phase += dt;

      // The water solver stores a height field and its previous state. Their
      // difference gives us the local surface velocity, while the height
      // gradient gives the direction a floating object is carried in.
      const height = level[i];
      const waveVelocity = (height - previous[i]) / tick;
      const gradientX = (level[i + 1] - level[i - 1]) * 0.5;
      const gradientY = (level[i + columns] - level[i - columns]) * 0.5;
      const waveX = clamp(-gradientX * waveGradientScale, -32, 32);
      const waveY = clamp(-gradientY * waveGradientScale, -32, 32);
      const surfaceLift = clamp(height * 13, -24, 24);
      const idleX = Math.sin(p.phase * 0.8) * 5;
      const idleY = Math.cos(p.phase * 1.3) * 4;

      // Buoyancy pulls the pellet toward the moving water surface. Inertia
      // and drag make the response lag naturally instead of teleporting it.
      const targetX = p.anchorX + idleX + waveX * 0.18;
      const targetY = p.anchorY + idleY + surfaceLift;
      p.vx += ((targetX - p.x) * 1.4 + waveVelocity * gradientX * 10) * dt;
      p.vy += ((targetY - p.y) * buoyancy + waveVelocity * waveVelocityScale) * dt;
      p.vx += waveX * dt;
      p.vy += waveY * dt;
      const resistance = Math.exp(-waterResistance * dt);
      p.vx *= resistance;
      p.vy *= resistance;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    // Pellets are finite floating bodies: when a wave pushes them together,
    // apply a soft separation impulse so they spread instead of overlapping.
    for (let a = 0; a < pellets.length; a++) {
      for (let b = a + 1; b < pellets.length; b++) {
        const first = pellets[a];
        const second = pellets[b];
        const dx = second.x - first.x;
        const dy = second.y - first.y;
        const distance = Math.max(0.001, Math.hypot(dx, dy));
        const minimum = first.radius + second.radius + 3;
        if (distance >= minimum) continue;
        const push = (minimum - distance) / minimum;
        const nx = dx / distance;
        const ny = dy / distance;
        const impulse = push * 18;
        first.vx -= nx * impulse * dt;
        first.vy -= ny * impulse * dt;
        second.vx += nx * impulse * dt;
        second.vy += ny * impulse * dt;
      }
    }

    for (const p of pellets) {
      p.x = Math.max(p.radius, Math.min(viewWidth - p.radius, p.x));
      p.y = Math.max(p.radius, Math.min(viewHeight - p.radius, p.y));
    }
  }
  function paintFood() {
    if (!foodLayer || (!hadFood && !school.pellets.size)) return;
    foodLayer.clearRect(0, 0, viewWidth, viewHeight);
    hadFood = school.pellets.size > 0;
    for (const p of school.pellets) {
      const bob = Math.sin(p.phase * 2.5);
      foodLayer.beginPath();
      foodLayer.ellipse(p.x, p.y, p.radius, p.radius * (0.85 + bob * 0.1), 0, 0, Math.PI * 2);
      foodLayer.fillStyle = "#85562f";
      foodLayer.fill();
      foodLayer.beginPath();
      foodLayer.arc(p.x - p.radius * 0.28, p.y - p.radius * 0.35, p.radius * 0.32, 0, Math.PI * 2);
      foodLayer.fillStyle = "#c39464";
      foodLayer.fill();
    }
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    remainder = 0;
    lastPoint = null;
    fishPointer = null;
    level.fill(0);
    previous.fill(0);
    waveActive = false;
    gl!.clear(gl!.COLOR_BUFFER_BIT); // Reveal the original CSS artwork at rest.
  }
  function draw(time: number) {
    frame = 0;
    const dt = Math.min(0.05, Math.max(0, (time - lastTime) / 1000));
    lastTime = time;
    if (waveActive) updateWaves(dt);
    const context = gl!;
    floatPellets(dt);
    const count = school.update(motion.matches && !school.pellets.size ? 0 : dt, fishPointer);
    paintFood();
    context.bindFramebuffer(context.FRAMEBUFFER, fishTarget);
    context.clear(context.COLOR_BUFFER_BIT);
    context.useProgram(fishProgram);
    context.bindBuffer(context.ARRAY_BUFFER, fishBuffer);
    context.bufferSubData(context.ARRAY_BUFFER, 0, school.vertices.subarray(0, count * 6));
    context.enableVertexAttribArray(joint);
    context.enableVertexAttribArray(tint);
    context.vertexAttribPointer(joint, 2, context.FLOAT, false, 24, 0);
    context.vertexAttribPointer(tint, 4, context.FLOAT, false, 24, 8);
    context.enable(context.BLEND);
    context.blendFuncSeparate(context.SRC_ALPHA, context.ONE_MINUS_SRC_ALPHA, context.ONE, context.ONE_MINUS_SRC_ALPHA);
    context.drawArrays(context.TRIANGLES, 0, count);
    context.disable(context.BLEND);
    context.disableVertexAttribArray(joint);
    context.disableVertexAttribArray(tint);
    context.bindFramebuffer(context.FRAMEBUFFER, null);
    context.useProgram(program);
    context.bindBuffer(context.ARRAY_BUFFER, buffer);
    context.enableVertexAttribArray(position);
    context.vertexAttribPointer(position, 2, context.FLOAT, false, 0, 0);
    context.drawArrays(context.TRIANGLES, 0, 3);
    if ((!motion.matches || school.pellets.size) && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function updateWaves(dt: number) {
    remainder += dt;
    while (remainder >= tick) {
      remainder -= tick;
      if (advance() < 0.00015) { waveActive = false; break; }
    }
    for (let y = 1; y < rows - 1; y++) {
      for (let i = y * columns + 1; i < (y + 1) * columns - 1; i++) {
        slopes[i * 4] = Math.max(1, Math.min(255, Math.round(128 + 127 * (level[i + 1] - level[i - 1]))));
        slopes[i * 4 + 1] = Math.max(1, Math.min(255, Math.round(128 + 127 * (level[i + columns] - level[i - columns]))));
      }
    }
    gl!.texSubImage2D(gl!.TEXTURE_2D, 0, 0, 0, columns, rows, gl!.RGBA, gl!.UNSIGNED_BYTE, slopes);
  }

  function addPressure(cx: number, cy: number, strength: number, radius: number) {
    waveActive = true;
    for (let j = Math.max(1, Math.ceil(cy - radius)); j <= Math.min(rows - 2, cy + radius); j++) {
      for (let k = Math.max(1, Math.ceil(cx - radius)); k <= Math.min(columns - 2, cx + radius); k++) {
        const weight = Math.max(0, 1 - ((k - cx) ** 2 + (j - cy) ** 2) / (radius * radius));
        const i = j * columns + k;
        const pressure = strength * weight * weight;
        level[i] -= pressure;
        previous[i] -= pressure * 0.85;
      }
    }
  }

  function disturb(event: PointerEvent) {
    if (!event.isPrimary) return;
    const rect = canvas.getBoundingClientRect();
    fishPointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (motion.matches) return;
    const x = fishPointer.x / rect.width * (columns - 1);
    const y = fishPointer.y / rect.height * (rows - 1);
    const start = lastPoint ?? { x, y };
    const dx = x - start.x;
    const dy = y - start.y;
    const distance = Math.hypot(dx, dy);
    const amount = lastPoint ? Math.min(distance * 0.35, 3) : 1.2;
    lastPoint = { x, y };
    if (!amount) return;
    // Deposit a smooth depression along the stroke, not just at event endpoints.
    const samples = Math.max(1, Math.ceil(distance / 2));
    for (let s = 1; s <= samples; s++) {
      const cx = start.x + dx * s / samples;
      const cy = start.y + dy * s / samples;
      addPressure(cx, cy, amount / samples, 4);
    }
    if (!frame) {
      lastTime = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }
  function leave(event: PointerEvent) {
    if (!event.isPrimary) return;
    lastPoint = null;
    fishPointer = null;
  }
  function release(event: PointerEvent) { if (event.pointerType !== "mouse") leave(event); }
  function feed(event: MouseEvent) {
    if (!columns || event.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    school.serve(event.clientX - rect.left, event.clientY - rect.top);
    fishPointer = null; // Dropping food isn't a threat; further pointer movement is.
    paintFood();
    if (!frame) resume();
  }
  function resume() {
    lastTime = performance.now();
    if (!document.hidden && columns) draw(lastTime);
  }
  function refresh() {
    reset();
    slopes.fill(128);
    if (columns) gl!.texSubImage2D(gl!.TEXTURE_2D, 0, 0, 0, columns, rows, gl!.RGBA, gl!.UNSIGNED_BYTE, slopes);
    resume();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener("click", feed);
  canvas.addEventListener("pointermove", disturb);
  canvas.addEventListener("pointerdown", disturb);
  canvas.addEventListener("pointerleave", leave);
  canvas.addEventListener("pointercancel", leave);
  canvas.addEventListener("pointerup", release);
  motion.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    observer.disconnect();
    canvas.removeEventListener("click", feed);
    reset();
    canvas.removeEventListener("pointermove", disturb);
    canvas.removeEventListener("pointerdown", disturb);
    canvas.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("pointercancel", leave);
    canvas.removeEventListener("pointerup", release);
    motion.removeEventListener("change", refresh);
    document.removeEventListener("visibilitychange", refresh);
    gl.deleteTexture(fishTexture);
    gl.deleteFramebuffer(fishTarget);
    gl.deleteBuffer(fishBuffer);
    gl.deleteProgram(fishProgram);
    gl.deleteTexture(surface);
    gl.deleteTexture(picture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

export default function ErrorDigits() {
  const ref = useRef<HTMLCanvasElement>(null);
  const foodRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const artwork = new Image();
    let cleanup: (() => void) | undefined;
    const foodCanvas = foodRef.current!;
    artwork.onload = () => { cleanup = mountWater(canvas, foodCanvas, artwork); };
    artwork.src = "/404-scene.png";
    return () => {
      artwork.onload = null;
      cleanup?.();
    };
  }, []);

  return <>
    <canvas ref={ref} className={`agnl-not-found-water ${agnlNotFoundWaterClasses}`} aria-hidden="true" />
    <canvas ref={foodRef} className={`agnl-not-found-food ${agnlNotFoundFoodClasses}`} aria-hidden="true" />
  </>;
}
