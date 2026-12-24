/* A paper card made of one flat sheet of clear glass (.glass-card) lying on a sheet of pixels. The glass has no colour
   of its own: the middle is transparent, and the rim bends, stretches and splits the coloured pixels behind it.
   The pixels change slowly at rest; under the pointer, or in view on a phone, they gather into the Mona Lisa. Plain WebGL2; without it the card keeps its normal style. Pauses off-screen. */
(function () {
  /* liquid light: bands, folds and pools of colour */
  var FLOW = `
  vec3 flow(vec2 p) {                                      /* liquid light: bands, folds and pools of colour */
    vec2 q = p / uHalf, w = p / 170.0; float t = uT * 0.42;
    w += 0.55 * vec2(sin(w.y * 1.9 + t * 0.9), cos(w.x * 1.5 - t * 0.7));      /* bend the flow so it looks liquid */
    w += 0.28 * vec2(sin(w.y * 3.1 - t * 1.2), cos(w.x * 2.7 + t));
    vec3 lilac = vec3(0.80, 0.66, 0.95), sky = vec3(0.47, 0.80, 0.95), cobalt = vec3(0.16, 0.42, 0.92), teal = vec3(0.20, 0.76, 0.88), pink = vec3(1.0, 0.74, 0.88);
    vec3 c = mix(lilac, sky, smoothstep(-0.9, 0.8, q.x * 0.7 + 0.35 * q.y + 0.45 * sin(w.x * 1.1 - t)));
    c = mix(c, pink, 0.55 * smoothstep(0.25, 1.0, sin(w.x * 1.6 + w.y * 1.2 - t * 1.1 + 2.2)));
    c = mix(c, teal, 0.50 * smoothstep(0.35, 1.0, sin(w.x * 1.9 - w.y * 1.5 - t * 1.3)));
    c = mix(c, cobalt, 0.62 * smoothstep(0.45, 1.0, sin(w.x * 1.35 + w.y * 0.9 - t * 0.9 + 4.4)) * smoothstep(-0.25, 0.45, q.x));
    /* folds of light, like sun through water */
    float f = sin(w.x * 3.4 + w.y * 2.2 - t * 2.0) * 0.5 + 0.5; c += 0.26 * pow(f, 7.0);
    f = sin(w.x * 5.2 - w.y * 2.6 + t * 1.5) * 0.5 + 0.5; c += 0.13 * pow(f, 12.0);
    return mix(c, vec3(1.0), 0.16);
  }
  vec3 rich(vec3 c, float k) { float m = dot(c, vec3(0.3, 0.59, 0.11)); return clamp(m + (c - m) * k, 0.0, 1.0); }
  `;
  /* the pixels never slide: they stay on the grid and only pulse. At rest four of them lie on each other as one 13 px square.
     As uGen goes to 1 a square fades out and lights up again in a cell closer to the picture, a few times;
     there it shows as one coarse block of the picture, and at last as its fine pixels, which keep changing at random.
     Without the pointer they go back the same way.
     Extra squares (iTo.x > 1e5) belong to no picture: they light up in random cells all the time */
  var PVS = `#version 300 es
  precision highp float;
  layout(location=0) in vec2 iHome; layout(location=1) in vec2 iTo; layout(location=2) in vec3 iCol; layout(location=3) in vec2 iSeed;   /* seed of the pixel, seed of its square */
  uniform vec2 uRes, uHalf; uniform float uDpr, uHover, uT, uGen; uniform vec4 uText[3]; flat out vec4 vA;   /* uText: centre and half size of each line of text */
  ` + FLOW + `
  float rand(float x) { return fract(sin(x * 91.7 + 3.1) * 43758.5453); }
  vec2 cell(vec2 p) { return (floor(p / 13.0) + 0.5) * 13.0; }
  vec3 light(vec2 p) { return 1.0 - rich(flow(clamp(p, -uHalf, uHalf)), 1.9); }
  void main() {
    float far = clamp(length(iTo - iHome) / (2.0 * uHalf.x), 0.0, 1.0);
    float due = 0.42 * mix(iSeed.x, far, 0.4), k = clamp((uGen - due) / 0.58, 0.0, 1.0) * 5.0;
    float n = min(floor(k), 4.0), f = k - n, pulse = sin(3.1416 * f); pulse *= pulse;
    float lead = step(rand(iSeed.x + 0.37), 0.27);                      /* one of the four is seen on the way, so it never gets crowded */
    vec2 c = iHome; float r = 6.0, amp = 1.0 - smoothstep(0.0, 1.0, f);
    vec3 home = light(iHome) * mix(0.85, 1.05, uHover) * mix(0.10, 1.0, smoothstep(0.15, 0.95, 0.5 + 0.5 * sin(iSeed.y * 6.283 + uT * 0.9))), a = home;
    if (n > 0.5 && n < 2.5) {
      vec2 stray = vec2(rand(iSeed.x + n), rand(iSeed.x + n + 5.0)) - 0.5;
      c = cell(mix(iHome, iTo, n / 3.0) + stray * vec2(90.0, 80.0));
      a = light(c);
      amp = pulse * lead;
    } else if (n > 2.5) {
      a = 1.0 - iCol;
      if (n < 3.5) { c = cell(iTo); amp = pulse * lead; } else {
        c = iTo; r = 2.17; amp = smoothstep(0.0, 1.0, f);
        float t = uT * 0.42 + iSeed.x * 31.0, id = floor(t), e = sin(3.1416 * fract(t)); e *= e;      /* now and then a pixel tries another colour, or blinks */
        float dice = rand(iSeed.x + id * 0.137);
        if (dice < 0.22) a = mix(a, light(iTo + 160.0 * vec2(dice, -dice)), e * 0.75); else if (dice < 0.32) amp *= 1.0 - 0.8 * e;
      }
    }
    if (iTo.x > 1e5) {
      float t = uT * mix(0.22, 0.50, iSeed.y) + iSeed.x * 53.0, id = floor(t), e = sin(3.1416 * fract(t));
      c = cell((vec2(rand(iSeed.x + id * 0.173), rand(iSeed.y + id * 0.291)) * 2.0 - 1.0) * (uHalf + 26.0));
      vec2 d = abs(c) - uHalf; float near = 1e4;
      for (int i = 0; i < 3; i++) { vec2 v = max(abs(c - uText[i].xy) - uText[i].zw, 0.0); near = min(near, length(v)); }
      float mid = mix(0.05, 0.50, 1.0 - exp(-near * near / 6400.0));                         /* the closer to the words, the fewer */
      float keep = mix(mid, 0.85, exp(min(0.0, max(d.x, d.y) + 24.0 * (rand(iSeed.y + id * 0.37) - 0.5)) / 9.0));   /* a few more along the rim */
      r = 6.0; a = light(c) * mix(0.55, 1.0, rand(iSeed.x + id)) * mix(0.85, 1.05, uHover); amp = e * e * step(rand(iSeed.y + id * 0.71), keep);
    }
    vec2 q = vec2(gl_VertexID == 1 || gl_VertexID == 2 || gl_VertexID == 4 ? 1.0 : -1.0, gl_VertexID == 2 || gl_VertexID == 4 || gl_VertexID == 5 ? 1.0 : -1.0);
    gl_Position = vec4((c + q * r) * uDpr / uRes * 2.0, 0.0, 1.0);
    vA = clamp(vec4(a, 1.0) * amp, 0.0, 1.0);
  }`;
  var PFS = `#version 300 es
  precision mediump float; flat in vec4 vA; out vec4 o; void main() { o = vA; }`;
  var FS = `#version 300 es
  precision highp float;
  uniform vec2 uRes, uHalf; uniform float uDpr, uHover, uLift, uT; uniform sampler2D uScene; out vec4 o;
  const float R = 22.0, LENS = 28.0;                      /* corner radius, width of the curved rim (px) */
` + FLOW + `  float box(vec2 p) { vec2 q = abs(p) - uHalf + R; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - R; }
  float soft(vec2 p, float dy, float blur) { return 1.0 / (1.0 + exp(3.4 * box(p + vec2(0.0, dy)) / blur)); }   /* like a CSS box-shadow */
  vec4 halo(vec2 p) {
    vec2 q = clamp(p, -uHalf + 16.0, uHalf - 16.0); vec3 c = vec3(0.0);
    for (int i = -2; i <= 2; i++) c += flow(clamp(q + float(i) * vec2(20.0, 7.0), -uHalf, uHalf)) * 0.2;       /* blurred along the edge */
    float m = dot(c, vec3(0.3, 0.59, 0.11)); c = clamp((m + (c - m) * 2.3) * 0.80, 0.0, 1.0);
    float a1 = mix(0.22, 0.32, uLift) * soft(p, mix(8.0, 12.0, uLift), mix(30.0, 40.0, uLift));
    float a2 = mix(0.17, 0.24, uLift) * soft(p, 0.0, mix(20.0, 25.0, uLift));
    float a3 = mix(0.05, 0.08, uLift) * soft(p, mix(4.0, 6.0, uLift), mix(10.0, 15.0, uLift));
    float a = 1.0 - (1.0 - a1) * (1.0 - a2); vec2 f = (uRes / uDpr * 0.5 - abs(p)) / 14.0; float edge = clamp(min(f.x, f.y), 0.0, 1.0);
    return vec4(c * a * (1.0 - a3), 1.0 - (1.0 - a) * (1.0 - a3)) * edge;
  }
  /* the scene behind the glass, as light taken away from the white page: a faint grid and the pixels drawn on it */
  vec3 behind(vec2 p, vec2 keep) {                         /* keep: how much of the upright and of the level grid lines to draw */
    const float S = 13.0; vec2 f = abs(fract(p / S) - 0.5) * S;
    vec2 l = smoothstep(S * 0.5 - 1.0, S * 0.5 - 0.3, f) * keep; float line = max(l.x, l.y);
    vec4 px = texture(uScene, p * uDpr / uRes + 0.5);
    return px.rgb + vec3(0.145, 0.120, 0.065) * line * (1.0 - px.a);
  }
  vec4 ink(vec3 a) { a = clamp(a, 0.0, 1.0); float m = max(a.r, max(a.g, a.b)); return vec4(m - a, m); }
  vec4 over(vec4 a, vec4 b) { return a + b * (1.0 - a.a); }
  void main() {
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uDpr; float d = box(p);
    /* the same three-layer glow as the gold cards, coloured by the light flowing along the nearest edge */
    float spill = uHover; vec4 sh = halo(p);
    float cov = clamp(0.5 - d * uDpr, 0.0, 1.0);
    vec4 page = over(sh, ink(behind(p, vec2(1.0)) * 0.62 * smoothstep(30.0, 2.0, d)));
    if (cov <= 0.0) { o = page; return; }
    /* how deep in the lens band we are; the power makes the bend follow the round corner without a crease, however wide the band */
    vec2 u = clamp(1.0 - (uHalf - abs(p)) / LENS, 0.0, 1.0); float k = -1.0 / log2(1.0 - 0.2929 * R / LENS);
    float s = pow(pow(u.x, k) + pow(u.y, k), 1.0 / k);
    vec2 g = sign(p) * pow(u, vec2(k - 1.0)); g /= max(length(g), 0.00001);
    /* clear and undistorted in the middle; the rim is a lens that stretches the pixels behind it and splits their colours */
    float x = clamp(1.0 - s, 0.0, 1.0);
    /* one surface for both: the rim is a rounded shoulder, height = (1 - u^3)^(1/3). Its slope gives, by Snell's law, how far the view shifts */
    float u3 = pow(clamp(1.0 - x, 0.0, 0.999), 3.0), slope = atan(pow(u3 / (1.0 - u3), 0.6667));
    float bow = (pow(1.0 - u3, 0.3333) + 0.8) * LENS * tan(slope - asin(sin(slope) / 1.5)), band = clamp(bow / LENS, 0.0, 1.0);   /* band: everything else on the rim follows the refraction */
    vec2 keep = 1.0 - g * g * smoothstep(0.01, 0.12, band);                                  /* a grid line along the edge would be smeared over the whole rim, so it fades there */
    vec3 a = vec3(0.0);
    for (int i = 0; i < 4; i++) {                            /* slightly soft, as through thick glass */
      vec2 q = p + vec2(-g.y, g.x) * (float(i) - 1.5) * 1.3 * band - g * (float(i) - 1.5) * 1.2 * band;
      a += 0.25 * vec3(behind(q - g * bow * 0.80, keep).r, behind(q - g * bow, keep).g, behind(q - g * bow * 1.20, keep).b);
    }
    /* highlight: it starts at the very edge, where the rim is steepest and mirrors most (Fresnel), and fades inwards; only at the right end, none on the left.
       It only takes colour away and casts no shade of its own */
    vec2 v = max(uHalf - R - abs(p), 0.0); v = sqrt(v * v + 100.0) - 10.0; float az = dot(g, vec2(-0.7071, 0.7071));
    float lit = exp(-(1.0 - abs(az)) / 0.40 - v.x / 70.0 - v.y / 28.0) * mix(0.85, 1.0, smoothstep(-0.5, 0.5, az)) * smoothstep(-40.0, 40.0, p.x);
    float mirror = pow(1.0 - cos(slope), 2.6);
    a *= mix(0.92, 1.75, band); a += vec3(0.085, 0.055, 0.012) * band;
    a += vec3(0.16, 0.115, 0.03) * smoothstep(1.8, 0.4, abs(d + 0.6)) * (1.0 - lit);       /* the thin edge of the sheet */
    a *= 1.0 - clamp(1.9 * lit * mirror, 0.0, 1.0);
    o = mix(page, ink(a), cov);
  }`;
  /* Mona Lisa (public domain, via Wikimedia Commons), redrawn in the card's six colours as 36 x 42 RGB pixels */
  var PIC = 'XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2cND2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2cND2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2cND2cND2cND2cND2cND2cND2XJL2XJL2XJL2XJL2XJL2XJL2XJL2cND2cND2XJL2XJL2cND2cND2cND2cND2cND2cND2cND2XJL2XJL2cND2cND2cND2XJL2XJL2cND2cND2cND2XJL2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2+L7o+L7ocND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2XJL2XJL2XJL2cND2cND2cND2cND2cND2cND2cND2XJL2XJL2cND2cND2XJL2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2XJL2imLoSkbESkbESkbESkbESkbEimLoXJL2+L7ocND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2imLoSkbEimLoimLoimLoimLoSkbESkbESkbESkbEimLo+L7o+L7ocND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2+L7oimLoSkbEimLoXJL2XJL2imLoimLoSkbESkbESkbESkbESkbEimLo+L7o+L7ocND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2+L7oXJL2SkbEcND2+L7o//r++L7o+L7ocND2imLoSkbESkbESkbESkbESkbEXJL2+L7o+L7ocND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2cND2+L7o+L7oimLoXJL2//r+//r+//r+//r+//r++L7oXJL2imLoSkbESkbESkbESkbESkbE+L7o+L7ocND2cND2cND2cND2cND2cND2cND2cND2+L7o+L7ocND2cND2cND2cND2cND2cND2cND2+L7ocND2SkbEcND2//r+//r+//r+//r++L7o+L7ocND2XJL2imLoSkbESkbESkbESkbEXJL2+L7ocND2cND2cND2cND2cND2cND2cND2cND2+L7o+L7o+L7o+L7ocND2cND2cND2cND2+L7o+L7oimLoSkbEcND2+L7o+L7o+L7o+L7o+L7ocND2cND2cND2XJL2SkbESkbESkbESkbEimLocND2cND2cND2cND2cND2cND2cND2cND2cND2+L7ocND2cND2+L7o+L7o+L7o+L7o+L7o//r+cND2SkbEimLo+L7o+L7o+L7o+L7o+L7o+L7o+L7o+L7o+L7oXJL2SkbESkbESkbESkbESkbEXJL2XJL2XJL2cND2cND2XJL2cND2+L7ocND2XJL2XJL2XJL2XJL2XJL2+L7o+L7o+L7o//r+XJL2SkbEimLocND2cND2cND2+L7oXJL2imLoXJL2XJL2XJL2XJL2SkbESkbESkbESkbESkbEXJL2XJL2XJL2XJL2XJL2XJL2cND2+L7o+L7oXJL2XJL2XJL2XJL2XJL2cND2+L7o+L7o+L7oXJL2SkbESkbEXJL2imLoXJL2+L7oSkbEXJL2imLoSkbEXJL2cND2imLoSkbESkbESkbESkbEXJL2XJL2XJL2XJL2XJL2imLoXJL2+L7o+L7oXJL2XJL2imLoXJL2XJL2cND2+L7oXJL2cND2XJL2SkbEXJL2+L7ocND2cND2+L7oXJL2+L7ocND2cND2//r+cND2SkbESkbESkbESkbESkbEimLoimLoXJL2XJL2imLoimLoXJL2+L7o+L7oXJL2imLoXJL2imLoimLoimLoXJL2XJL2XJL2XJL2SkbEXJL2//r+//r++L7o+L7ocND2+L7o//r+//r++L7oXJL2SkbESkbESkbESkbESkbEXJL2XJL2XJL2XJL2XJL2imLoimLocND2+L7oXJL2XJL2XJL2imLoimLoimLoimLoimLoimLoimLoSkbEimLo//r+//r++L7o+L7ocND2+L7o//r++L7ocND2imLoSkbESkbEimLoSkbESkbEimLoXJL2cND2cND2cND2cND2cND2cND2cND2XJL2XJL2XJL2XJL2XJL2XJL2imLoimLoimLoSkbESkbESkbEcND2+L7o+L7oXJL2imLo+L7o+L7ocND2XJL2imLoSkbESkbEimLoSkbESkbESkbEimLoimLoimLoimLoimLoXJL2XJL2XJL2XJL2imLoXJL2XJL2XJL2XJL2XJL2imLoimLoSkbESkbESkbEXJL2+L7o+L7oimLoimLocND2cND2cND2XJL2imLoSkbESkbEimLoSkbESkbEimLoimLoimLoimLoimLoimLoimLoimLoimLoXJL2XJL2XJL2imLoimLoXJL2imLoimLoimLoimLoimLoSkbEXJL2+L7o+L7ocND2XJL2XJL2+L7ocND2XJL2imLoSkbESkbEimLoSkbESkbEimLoXJL2XJL2imLoimLoimLoimLoXJL2XJL2XJL2XJL2imLoimLoimLoimLoimLoXJL2XJL2imLoSkbESkbESkbEcND2//r+cND2cND2cND2cND2XJL2imLoimLoSkbESkbEimLoSkbESkbEimLoXJL2XJL2XJL2XJL2XJL2imLoXJL2XJL2imLoimLoimLoimLoXJL2XJL2XJL2XJL2XJL2imLoSkbESkbESkbESkbEcND2//r++L7ocND2XJL2imLoimLoSkbESkbESkbESkbESkbESkbEimLoXJL2XJL2XJL2XJL2XJL2imLoXJL2XJL2imLoimLoimLoimLoimLoimLoXJL2XJL2cND2imLoimLoSkbESkbESkbESkbEXJL2XJL2imLoimLoimLoSkbESkbESkbESkbESkbESkbESkbESkbEimLoXJL2XJL2XJL2XJL2XJL2imLoXJL2XJL2XJL2imLoXJL2XJL2XJL2cND2cND2cND2XJL2SkbESkbESkbESkbESkbESkbEimLoSkbESkbESkbEimLoimLoimLoSkbESkbESkbESkbESkbEimLoXJL2imLoXJL2imLoimLoimLoimLoXJL2XJL2XJL2XJL2XJL2XJL2cND2cND2cND2XJL2SkbEimLoimLoSkbESkbESkbEcND2XJL2imLoimLoimLoXJL2XJL2SkbESkbESkbESkbESkbEimLoXJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2XJL2cND2cND2cND2cND2XJL2imLoimLoSkbESkbESkbESkbEcND2+L7oXJL2XJL2XJL2cND2cND2imLoSkbESkbEimLoSkbESkbEimLoXJL2XJL2XJL2cND2XJL2cND2XJL2XJL2imLoimLoimLoimLoXJL2XJL2imLoimLoSkbESkbESkbESkbESkbEXJL2cND2+L7ocND2cND2cND2+L7ocND2imLoSkbEimLoimLoimLoSkbESkbEimLoSkbEimLoimLoSkbEXJL2XJL2imLoimLoXJL2imLoSkbESkbEimLoimLoSkbESkbESkbESkbEimLocND2+L7o+L7o+L7ocND2+L7o+L7o+L7o+L7oXJL2SkbEimLoimLoimLoSkbESkbEimLoimLoXJL2XJL2XJL2cND2XJL2imLoXJL2XJL2imLoimLoSkbEimLoimLoSkbESkbESkbEimLo+L7o//r++L7o+L7o+L7o+L7o+L7o+L7o+L7o+L7oXJL2SkbEXJL2imLoSkbEimLoSkbESkbEimLoXJL2+L7o+L7ocND2XJL2XJL2XJL2XJL2imLoimLoimLoimLoimLoSkbESkbESkbEXJL2//r+//r+//r++L7o+L7o+L7o+L7o+L7o+L7o+L7oXJL2imLoimLoimLoSkbESkbEimLoSkbESkbEimLocND2cND2cND2cND2cND2XJL2XJL2imLoXJL2XJL2imLoSkbESkbESkbEimLocND2//r+//r++L7o+L7o+L7o+L7o+L7o+L7o+L7o+L7oimLoimLoimLoSkbESkbEimLoXJL2imLoSkbEimLoXJL2cND2cND2XJL2cND2cND2XJL2imLoXJL2imLoSkbESkbESkbEimLocND2+L7o//r+//r++L7o+L7o+L7o+L7o+L7o+L7o+L7o+L7oimLoimLoimLoimLoXJL2cND2cND2XJL2imLoSkbESkbEimLoXJL2SkbEXJL2cND2XJL2cND2XJL2SkbESkbESkbESkbEcND2//r+//r+//r++L7o+L7o+L7o+L7o+L7o+L7o//r++L7ocND2imLoimLoXJL2+L7o+L7o+L7ocND2XJL2imLoSkbESkbESkbEimLoimLoimLoXJL2XJL2+L7oimLoSkbESkbESkbESkbEcND2//r+//r+//r++L7o+L7o//r+//r+//r+//r+//r+//r++L7oXJL2cND2cND2XJL2imLoimLoSkbESkbESkbESkbESkbESkbEimLoXJL2cND2cND2cND2imLoSkbESkbEimLoSkbEimLoXJL2cND2+L7o//r+//r+//r+//r+//r+//r+//r+//r++L7ocND2XJL2imLoimLoSkbESkbESkbESkbESkbESkbESkbESkbEimLoSkbEXJL2XJL2XJL2imLoSkbESkbESkbEimLoimLoXJL2XJL2imLoimLoimLocND2+L7o+L7o//r+//r+//r++L7oXJL2imLoimLoSkbESkbESkbESkbEimLoimLoSkbESkbESkbEimLoimLoimLoXJL2cND2XJL2SkbEimLoimLoimLoimLoXJL2XJL2imLoimLoimLoimLoimLoimLoimLoXJL2XJL2XJL2XJL2imLoimLoSkbESkbESkbEimLoXJL2imLoimLoSkbESkbESkbESkbEimLoimLoXJL2cND2cND2imLoimLoimLoimLoimLoXJL2imLoimLoimLoimLoXJL2XJL2XJL2XJL2imLoimLoXJL2imLoimLoSkbESkbESkbEimLoXJL2imLoimLoimLoimLoimLoimLoSkbEimLoimLoimLoXJL2imLoSkbEimLoimLoimLoimLoimLoimLoimLoimLoimLoXJL2XJL2XJL2imLoimLoimLoimLoSkbESkbESkbESkbEimLoimLoimLoimLoimLoXJL2XJL2imLoimLoimLoimLoimLoXJL2XJL2imLoimLoimLoSkbESkbEimLoimLoimLoimLoimLoimLoimLoimLoimLoimLoimLoimLoimLoSkbESkbESkbEimLoimLoSkbESkbEimLoXJL2XJL2XJL2imLoimLoSkbESkbEimLo', COLS = 36, ROWS = 42, STACK = 4;
  var PAD = 64;
  function glass(card) {
    var cv = document.createElement('canvas'); cv.className = 'glass-skin'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true }); if (!gl) return;
    function program(vs, fs, names) {
      var pr = gl.createProgram(), ok = true;
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (x) {
        var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { ok = false; console.warn('glass card:', gl.getShaderInfoLog(s)); } gl.attachShader(pr, s);
      });
      gl.linkProgram(pr); if (!ok || !gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
      var u = {}; names.forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); }); return { p: pr, u: u };
    }
    var A = program('#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.0-1.0,0,1);}', FS, ['uRes', 'uHalf', 'uDpr', 'uHover', 'uLift', 'uT', 'uScene']);
    var B = program(PVS, PFS, ['uRes', 'uHalf', 'uDpr', 'uHover', 'uT', 'uGen', 'uText']); if (!A || !B) return;
    var tex = gl.createTexture(), fbo = gl.createFramebuffer(), buf = gl.createBuffer(), dots = gl.createVertexArray(), plain = gl.createVertexArray(), N = COLS * ROWS, extra = 0, text = new Float32Array(12);
    gl.bindVertexArray(dots); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    [[2, 0], [2, 8], [3, 16], [2, 28]].forEach(function (a, i) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, a[0], gl.FLOAT, false, 36, a[1]); gl.vertexAttribDivisor(i, 1); });
    card.insertBefore(cv, card.firstChild); card.classList.add('glass-on');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var w = 0, h = 0, dpr = 1, raf = 0, hover = 0, lift = 0, gen = 0, posX = -9999, posY = 91, tall = false, seen = false, touch = !!window.matchMedia && matchMedia('(hover: none)').matches, want = 0, time = 7, last = 0, on = !window.IntersectionObserver;
    function size() {
      w = card.offsetWidth; h = card.offsetHeight; tall = w <= 640; card.classList.toggle('glass-tall', tall); h = card.offsetHeight;
      posX = tall ? -78 : Math.floor((w / 2 - 34) / 13) * 13 - 156; posY = tall ? Math.floor((h / 2 - 24) / 13) * 13 : 91;   /* beside the text, or above it on a phone */
      dpr = Math.min(2, window.devicePixelRatio || 1); if (!w) return;
      
      /* on a narrow screen the glow only gets the room beside the card, so it never widens the page */
      var b = card.getBoundingClientRect(), mid = (b.left + b.right) / 2;   /* the middle is right even while the card is scaled */
      var px = Math.max(0, Math.min(PAD, Math.floor(Math.min(mid, document.body.clientWidth - mid) / 1.02 - w / 2)));
      cv.style.left = -px + 'px'; cv.style.width = (w + 2 * px) + 'px'; cv.width = Math.round((w + 2 * px) * dpr); cv.height = Math.round((h + 2 * PAD) * dpr);
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      place();
    }
    /* where every pixel rests (seldom near the words) and where it belongs in the picture */
    function rnd(i, j) { var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    function place() {
      var box = card.getBoundingClientRect(), z = box.width / w || 1;
      text.fill(1e4); card.querySelectorAll('h4, .authors, .venue').forEach(function (e, i) {
        if (i > 2) return; var g = document.createRange(); g.selectNodeContents(e); var b = g.getBoundingClientRect(); if (!b.width) return;
        text.set([(b.left + b.width / 2 - box.left) / z - w / 2, h / 2 - (b.top + b.height / 2 - box.top) / z, b.width / 2 / z, b.height / 2 / z], i * 4);
      });
      var homes = [], S = 13, X = Math.ceil((w / 2 + 26) / S), Y = Math.ceil((h / 2 + 26) / S);
      for (var y = -Y; y < Y; y++) for (var x = -X; x < X; x++) {
        var cx = (x + .5) * S, cy = (y + .5) * S, d = Math.max(Math.abs(cx) - w / 2, Math.abs(cy) - h / 2);
        var near = 1e4;
        for (var i = 0; i < 12; i += 4) near = Math.min(near, Math.hypot(Math.max(0, Math.abs(cx - text[i]) - text[i + 2]), Math.max(0, Math.abs(cy - text[i + 1]) - text[i + 3])));
        var mid = .04 + .40 * (1 - Math.exp(-near * near / 6400));
        var want = mid + (.85 - mid) * Math.exp(Math.min(0, d + 24 * (rnd(x + 60, y) - .5)) / 9);      /* the same odds as for the extra squares in the shader */
        homes.push([Math.pow(rnd(x, y + 40), 1 / want), cx, cy]);
      }
      homes.sort(function (a, b) { return b[0] - a[0]; }); homes = homes.slice(0, Math.ceil(N / STACK));
      var pic = atob(PIC), order = [], out = new Float32Array((N + (extra = Math.round(X * Y * 1.7))) * 9), T = 13 / 3;
      for (var i = 0; i < N; i++) order.push(i);
      order.sort(function (a, b) { return rnd(a, 3) - rnd(b, 3); });
      for (i = 0; i < N; i++) {
        var c = order[i], col = c % COLS, row = Math.floor(c / COLS), hm = homes[i % homes.length], side = Math.min(col, COLS - 1 - col), end = Math.min(row, ROWS - 1 - row), out1 = 0, out2 = 0;
        if (rnd(c, 9) > .22 + side * .17) out1 = (col < COLS / 2 ? -1 : 1) * Math.floor(1 + rnd(c, 13) * 7);      /* the sides stay loose */
        if (rnd(c, 17) > .22 + end * .17) out2 = (row < ROWS / 2 ? -1 : 1) * Math.floor(1 + rnd(c, 19) * (tall ? 5 : 7));   /* so do the top and bottom; beside the text they drift out past the glass */
        out.set([hm[1], hm[2], posX + (col + out1 + .5) * T, posY - (row + out2 + .5) * T, pic.charCodeAt(c * 3) / 255, pic.charCodeAt(c * 3 + 1) / 255, pic.charCodeAt(c * 3 + 2) / 255, rnd(i, 21), rnd(i % homes.length, 5)], i * 9);
      }
      for (i = N; i < N + extra; i++) out.set([0, 0, 1e6, 0, 0, 0, 0, rnd(i, 31), rnd(i, 47)], i * 9);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
    }
    function draw(now) {
      raf = 0; if (!w) return;
      var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      if (reduce) hover = lift = gen = want;
      else {
        hover += (want - hover) * (1 - Math.exp(-dt * (want ? 4.5 : 2.6)));
        lift += Math.max(-dt / .2, Math.min(dt / .2, want - lift));   /* the glow grows with the card: 0.2 s, like every other card */
        gen += Math.max(-dt / 3.0, Math.min(dt / 2.2, want - gen));   /* gather, or go back the same way */
        time += dt * (.26 + .30 * hover);                  /* very slow at rest, livelier under the pointer */
      }
      gl.viewport(0, 0, cv.width, cv.height);
      [B, A].forEach(function (g) {
        gl.useProgram(g.p); gl.uniform2f(g.u.uRes, cv.width, cv.height); gl.uniform2f(g.u.uHalf, w / 2, h / 2);
        gl.uniform1f(g.u.uDpr, dpr); gl.uniform1f(g.u.uHover, hover); gl.uniform1f(g.u.uT, time);
        if (g === B) {   /* first the pixels, into a texture */
          gl.uniform1f(g.u.uGen, posX > -9000 ? gen : 0); gl.uniform4fv(g.u.uText, text); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
          gl.enable(gl.BLEND); gl.blendEquation(gl.MAX);   /* overlapping pulses: the stronger one shows */
          gl.bindVertexArray(dots); gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, N + extra); gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        } else {         /* then the glass, looking at that texture */
          gl.uniform1f(g.u.uLift, lift * lift * (3 - 2 * lift)); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(g.u.uScene, 0);
          gl.bindVertexArray(plain); gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      });
      if (on && !reduce) kick(); else last = 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(draw); }
    /* a mouse calls the picture by hovering. On a touch screen or a narrow page it comes when the card is well in view, and a tap toggles it */
    function auto() { return touch || tall; }
    function light(v) { return function () { if (!auto()) { want = v; kick(); } }; }
    card.addEventListener('click', function () { if (auto()) { want = want ? 0 : 1; kick(); } });
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      seen = es[es.length - 1].intersectionRatio >= .5; if (auto()) { want = seen ? 1 : 0; kick(); }
    }, { rootMargin: '-18% 0px -18% 0px', threshold: [0, .5] }).observe(card);
    card.addEventListener('pointerenter', light(1)); card.addEventListener('pointerleave', light(0)); card.addEventListener('pointercancel', light(0));
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { on = es[0].isIntersecting; if (on) kick(); }).observe(card);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); kick(); }).observe(card); else window.addEventListener('resize', function () { size(); kick(); });
    size(); kick(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { size(); kick(); });
  }
  function init() { [].forEach.call(document.querySelectorAll('.glass-card'), glass); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
