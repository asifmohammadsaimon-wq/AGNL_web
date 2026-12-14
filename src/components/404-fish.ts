type Point = { x: number; y: number };
type Bone = Point & { angle: number };
type Pellet = Point & {
  anchorX: number;
  anchorY: number;
  phase: number;
  radius: number;
  vx: number;
  vy: number;
};
type Color = readonly [number, number, number];
const tau = 2 * Math.PI;
const escapeRadius = 120; // CSS pixels, independent of the rendering resolution.
const profile = [0.035, 0.085, 0.106, 0.104, 0.088, 0.065, 0.042, 0.024, 0.019];
const back: Color = [0.28, 0.41, 0.32];
const flank: Color = [0.58, 0.65, 0.48];
const belly: Color = [0.75, 0.79, 0.62];
const fin: Color = [0.49, 0.59, 0.44];
const shade: Color = [0.25, 0.33, 0.27];
const random = (a: number, b: number) => a + Math.random() * (b - a);
export const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

function offset(p: Bone, forward: number, side: number): Point {
  const c = Math.cos(p.angle), s = Math.sin(p.angle);
  return { x: p.x + c * forward - s * side, y: p.y + s * forward + c * side };
}

export function createFishSchool(onBite: (x: number, y: number) => void) {
  const pellets = new Set<Pellet>();
  const fish = Array.from({ length: 10 }, (_, i) => ({
    x: 0, y: 0, targetX: 0, targetY: 0, age: 0,
    heading: random(0, tau), turn: 0, phase: random(0, tau), depth: random(0.1, 0.9),
    scale: random(0.7, 1.15), pace: random(0.45, 0.85), speed: 0.5,
    glide: random(3, 8), cruising: true, length: 0, index: i,
    alert: 0, escapeHeading: 0, escapeBias: random(-0.18, 0.18),
    meals: [] as Pellet[], mouth: 0, cooldown: 0,
    bones: profile.map(() => ({ x: 0, y: 0, angle: 0 })),
  })).sort((a, b) => b.depth - a.depth);
  const vertices = new Float32Array(10 * 480 * 6);
  let used = 0, width = 0, height = 0;

  function serve(x: number, y: number) {
    // Two distinct reservations per fish per serving, including queued servings.
    const spread = Math.min(85, Math.min(width, height) * 0.2);
    const rotation = random(0, tau);
    for (const f of fish) {
      for (let k = 0; k < 2; k++) {
        const angle = rotation + tau * (f.index + random(-0.4, 0.4)) / fish.length;
        const radius = spread * Math.sqrt(random(0.04, 1));
        const reflect = (v: number, limit: number) => clamp(Math.min(Math.abs(v), 2 * limit - v), 3, limit - 3);
        const px = reflect(x + radius * Math.cos(angle), width);
        const py = reflect(y + radius * Math.sin(angle), height);
        // Edge drops drift into reachable water, rather than jumping there.
        const pad = f.length * 1.45;
        const pellet = {
          x: px,
          y: py,
          anchorX: clamp(px, pad, width - pad),
          anchorY: clamp(py, pad, height - pad),
          phase: random(0, tau),
          radius: random(2, 3.2),
          vx: random(-2, 2),
          vy: random(-2, 2),
        };
        pellets.add(pellet);
        f.meals.push(pellet);
      }
    }
  }

  function aim(f: typeof fish[number]) {
    const pad = f.length * 0.85;
    f.targetX = random(pad, width - pad);
    f.targetY = random(pad, height - pad);
    f.age = random(4, 11);
  }

  function resize(w: number, h: number) {
    for (const f of fish) {
      f.length = Math.min(92, Math.min(w, h) * 0.11) * f.scale;
      const pad = f.length * 0.85;
      f.x = clamp(width ? f.x * w / width : (f.index % 5 + random(0.22, 0.78)) * w / 5, pad, w - pad);
      f.y = clamp(height ? f.y * h / height : (Math.floor(f.index / 5) + random(0.22, 0.78)) * h / 2, pad, h - pad);
      for (const pellet of f.meals) {
        pellet.x *= w / width;
        pellet.y *= h / height;
        pellet.anchorX = clamp(pellet.anchorX * w / width, pad * 1.7, w - pad * 1.7);
        pellet.anchorY = clamp(pellet.anchorY * h / height, pad * 1.7, h - pad * 1.7);
      }
    }
    width = w; height = h;
    fish.forEach(aim);
  }

  function swim(f: typeof fish[number], dt: number, pointer: Point | null) {
    const length = f.length;
    const pad = length * 0.85;
    f.age -= dt;
    if (Math.hypot(f.targetX - f.x, f.targetY - f.y) < length || f.age <= 0) aim(f);
    let threat = 0;
    if (pointer) {
      const awayX = f.x - pointer.x, awayY = f.y - pointer.y;
      const distance = Math.hypot(awayX, awayY);
      if (distance < escapeRadius) {
        threat = 0.3 + 0.7 * (1 - distance / escapeRadius);
        const away = distance > 0.1 ? Math.atan2(awayY, awayX) : f.heading;
        f.escapeHeading = away + f.escapeBias + 0.06 * Math.sin(f.phase * 0.2);
      }
    }
    f.alert += (threat - f.alert) * (1 - Math.exp(-(threat > f.alert ? 15 : 2.4) * dt));
    f.cooldown = Math.max(0, f.cooldown - dt);
    const food = !threat && f.alert < 0.22 && !f.cooldown ? f.meals[0] : undefined;
    const foodDistance = food ? Math.hypot(food.x - f.x, food.y - f.y) : Infinity;
    const bearing = food ? Math.atan2(food.y - f.y, food.x - f.x) :
      Math.atan2(f.targetY - f.y, f.targetX - f.x) + 0.16 * Math.sin(f.phase * 0.29);
    const course = bearing + angleDiff(f.escapeHeading, bearing) * Math.min(1, f.alert * 3.4);
    let dx = Math.cos(course), dy = Math.sin(course);
    for (const other of fish) {
      if (other === f) continue;
      const x = f.x - other.x, y = f.y - other.y;
      const distance = Math.max(0.1, Math.hypot(x, y));
      const separation = Math.max(0, 1 - distance / ((length + other.length) * (food ? 0.45 : 1)));
      const steer = food ? clamp((foodDistance / length - 0.5) / 2, 0.015, 1) : 4;
      dx += steer * separation * x / distance;
      dy += steer * separation * y / distance;
    }
    // At close range steer the lips, not the fish's usual wide cruising margin.
    // Food drifts inboard; the hard silhouette bounds remain in force below.
    const margin = pad + length * (food ? 0.15 : 1);
    dx += 3 * (Math.max(0, margin - f.x) - Math.max(0, margin - width + f.x)) / length;
    dy += 3 * (Math.max(0, margin - f.y) - Math.max(0, margin - height + f.y)) / length;
    const turn = angleDiff(Math.atan2(dy, dx), f.heading);
    const turnLimit = 2.4 + 5 * f.alert;
    f.turn += (clamp(turn * (2.8 + 4 * f.alert), -turnLimit, turnLimit) - f.turn) *
      (1 - Math.exp(-(5 + 8 * f.alert) * dt));
    f.heading += f.turn * dt;
    f.glide -= dt;
    if (f.glide <= 0) {
      f.cruising = !f.cruising;
      f.glide = f.cruising ? random(3, 7) : random(0.8, 2.1);
    }
    const cruise = f.pace * (f.cruising ? 1 : 0.4) / (1 + 0.35 * Math.abs(turn));
    // Turn first rather than lunging toward a pointer directly ahead.
    const approach = clamp((foodDistance / length - 0.42) * 2.4, -0.45, 1.5) * Math.max(0.1, Math.cos(turn));
    const desired = food ? approach : cruise + 2.7 * f.alert / (1 + 0.65 * Math.abs(turn));
    f.speed += (desired - f.speed) * (1 - Math.exp(-(food ? 5 : 1.6 + 5 * f.alert) * dt));
    f.x = clamp(f.x + Math.cos(f.heading) * length * f.speed * dt, pad, width - pad);
    f.y = clamp(f.y + Math.sin(f.heading) * length * f.speed * dt, pad, height - pad);
    f.phase += dt * (1.7 + 9 * f.speed);

    // Every joint is anchored at the preceding bone. A traveling bend grows
    // toward the tail, while the spine lags the head through a turn.
    const head = f.bones[0];
    head.angle = f.heading;
    const gape = food && Math.abs(turn) < 0.5 ? clamp(2 - foodDistance / length * 2, 0, 1) : 0;
    f.mouth += (gape - f.mouth) * (1 - Math.exp(-12 * dt));
    const extension = length * (0.37 + 0.045 * f.mouth);
    head.x = f.x + Math.cos(f.heading) * extension;
    head.y = f.y + Math.sin(f.heading) * extension;
    if (food && f.mouth > 0.45) {
      const lips = offset(head, length * 0.032, 0);
      if (Math.hypot(lips.x - food.x, lips.y - food.y) < food.radius + length * 0.055) {
        f.meals.shift();
        pellets.delete(food);
        f.cooldown = 0.55;
        onBite(food.x, food.y);
      }
    }
    for (let j = 1; j < f.bones.length; j++) {
      const t = j / (f.bones.length - 1);
      const bone = f.bones[j];
      bone.angle = f.heading - clamp(f.turn * 0.28, -0.9, 0.9) * t +
        Math.sin(f.phase - t * 4.4) * t * Math.min(1.05, 0.1 + 0.65 * f.speed);
      bone.x = f.bones[j - 1].x - Math.cos(bone.angle) * length * 0.098;
      bone.y = f.bones[j - 1].y - Math.sin(bone.angle) * length * 0.098;
    }
  }

  function vertex(p: Point, color: Color, opacity: number) {
    vertices[used++] = p.x; vertices[used++] = p.y;
    vertices[used++] = color[0]; vertices[used++] = color[1]; vertices[used++] = color[2];
    vertices[used++] = opacity;
  }

  function mesh(f: typeof fish[number], shadow: boolean) {
    const l = f.length;
    const alpha = shadow ? 0.10 - f.depth * 0.035 : 0.70 - f.depth * 0.38;
    const bones = shadow ? f.bones.map(b => ({ ...b, x: b.x + l * 0.055, y: b.y + l * (0.07 + 0.09 * f.depth) })) : f.bones;
    function triangle(a: Point, b: Point, c: Point, color: Color, opacity = alpha) {
      for (const p of [a, b, c]) vertex(p, shadow ? shade : color, opacity);
    }
    for (const side of [-1, 1]) {
      const shoulder = bones[2], hip = bones[4], tail = bones[8];
      const sweep = Math.sin(f.phase * 0.8) * 0.04;
      for (const [joint, size] of [[shoulder, 1], [hip, 0.60]] as const) {
        const root = offset(joint, 0, l * 0.055 * side);
        const tip = offset(joint, l * (-0.16 + sweep) * size, l * (0.09 + 0.13 * size) * side);
        triangle(root, tip, offset(joint, -l * 0.11 * size, l * 0.075 * side), fin, alpha * 0.7);
      }
      triangle(offset(tail, 0.02 * l, 0), offset(tail, -0.23 * l, 0.14 * l * side),
        offset(tail, -0.14 * l, 0), fin, alpha * 0.88);
    }
    for (let j = 0; j < bones.length - 1; j++) {
      for (const side of [-1, 1]) {
        const a = bones[j], b = bones[j + 1];
        const edgeA = offset(a, 0, l * profile[j] * side);
        const edgeB = offset(b, 0, l * profile[j + 1] * side);
        const edge = shadow ? shade : side === 1 ? flank : belly;
        const spine = shadow ? shade : back;
        vertex(a, spine, alpha); vertex(b, spine, alpha); vertex(edgeA, edge, alpha);
        vertex(b, spine, alpha); vertex(edgeB, edge, alpha); vertex(edgeA, edge, alpha);
      }
    }
    const head = bones[0];
    triangle(offset(head, 0.032 * l, 0), offset(head, 0, -profile[0] * l), offset(head, 0, profile[0] * l), flank);
    if (!shadow && f.mouth > 0.02) {
      const gape = l * f.mouth * 0.043;
      triangle(offset(head, 0.032 * l, -gape), offset(head, -gape, 0), offset(head, 0.032 * l, gape), shade);
    }
    if (!shadow) for (const side of [-1, 1]) {
      const eye = offset(bones[1], 0.025 * l, side * 0.061 * l);
      for (let j = 0; j < 6; j++) {
        const a = j * tau / 6, b = (j + 1) * tau / 6, r = l * 0.013;
        triangle(eye, { x: eye.x + r * Math.cos(a), y: eye.y + r * Math.sin(a) },
          { x: eye.x + r * Math.cos(b), y: eye.y + r * Math.sin(b) }, back);
      }
    }
  }

  function update(dt: number, pointer: Point | null = null) {
    used = 0;
    for (const f of fish) swim(f, dt, pointer);
    for (const f of fish) mesh(f, true);
    for (const f of fish) mesh(f, false);
    return used / 6;
  }
  return { resize, update, vertices, serve, pellets };
}
