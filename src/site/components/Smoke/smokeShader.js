export const vertexShader = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

export const fragmentShader = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uAmount;
uniform float uScroll;
uniform vec3 uTintA;
uniform vec3 uTintB;
uniform vec3 uTrail[16];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    value += amp * noise(p);
    p = turn * p;
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  float aspect = uResolution.x / uResolution.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.05;
  vec2 drift = vec2(0.0, -t * 2.2 + uScroll * 0.5);

  vec2 q = vec2(fbm(p * 1.4 + drift), fbm(p * 1.4 + vec2(5.2, 1.3) + drift * 0.8));
  vec2 r = vec2(fbm(p * 2.0 + 3.2 * q + vec2(1.7, 9.2) + drift * 1.4), fbm(p * 2.0 + 3.2 * q + vec2(8.3, 2.8) + vec2(t, 0.0)));
  float f = fbm(p * 1.7 + 2.6 * r + drift);

  float body = smoothstep(0.42, 1.0, f);
  float ground = mix(1.0, 0.35, smoothstep(0.0, 0.95, uv.y));
  float sides = 0.55 + 0.45 * (smoothstep(0.35, 0.0, uv.x) + smoothstep(0.65, 1.0, uv.x));

  float trail = 0.0;
  for (int i = 0; i < 16; i++) {
    vec3 s = uTrail[i];
    if (s.z <= 0.0) continue;
    float age = 1.0 - s.z;
    vec2 d = uv - s.xy - vec2(0.0, age * 0.08);
    d.x *= aspect;
    float spread = 0.0015 + age * 0.012;
    trail += s.z * exp(-dot(d, d) / spread);
  }
  trail *= 0.55 + 0.9 * smoothstep(0.25, 0.85, f + 0.2);

  float density = clamp(body * ground * sides * uAmount + trail * 0.75, 0.0, 0.92);
  vec3 tint = mix(uTintA, uTintB, smoothstep(0.15, 0.85, uv.x + (r.x - 0.5) * 0.7));
  vec3 color = mix(tint, vec3(1.0, 0.95, 0.88), 0.45 + 0.35 * f);
  gl_FragColor = vec4(color * density, density);
}
`;
