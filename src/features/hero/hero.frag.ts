export const fragmentShader = /* glsl */ `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uSpeed;
  uniform float uGrainStrength;
  uniform float uWaveScale;
  uniform float uContrast;
  uniform vec3 uColorBase;
  uniform vec3 uColorMidDark;
  uniform vec3 uColorMidLight;
  uniform vec3 uColorHighlight;

  varying vec2 vUv;

  // ---------------------------------------------------------
  // Hash & Noise Functions
  // ---------------------------------------------------------
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  // Smooth quintic interpolation noise for fluid, smoky billows
  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Directional rotation function to create organic fluid eddies
  vec2 rotate(vec2 p) {
    return vec2(p.x * 0.819 + p.y * 0.573, -p.x * 0.573 + p.y * 0.819);
  }

  // Smooth Fractal Brownian Motion (FBM) with 4 octaves
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.52;
    vec2 shift = vec2(3.14, 6.28);

    for (int i = 0; i < 4; i++) {
      value += amplitude * smoothNoise(p);
      p = rotate(p) * 2.05 + shift;
      amplitude *= 0.48;
    }
    return value;
  }

  // ---------------------------------------------------------
  // Seamless 35mm Film Grain (per-pixel dynamic noise)
  // ---------------------------------------------------------
  float animatedGrain(vec2 uv, float t) {
    vec2 p = uv * uResolution.xy;
    float seed = dot(p, vec2(12.9898, 78.233)) + fract(t * 13.37) * 43758.5453;
    float n = fract(sin(seed) * 43758.5453);
    return (n - 0.5);
  }

  // ---------------------------------------------------------
  // Main Shading
  // ---------------------------------------------------------
  void main() {
    float t = uTime * uSpeed;

    // Aspect-ratio correction centered at origin
    vec2 p = (vUv - 0.5) * 2.0;
    p.x *= uResolution.x / uResolution.y;
    p *= uWaveScale;

    // Smooth organic mouse interaction (gentle deflection)
    vec2 mouseNorm = (uMouse - 0.5) * 2.0;
    mouseNorm.x *= uResolution.x / uResolution.y;
    vec2 mouseDelta = p - mouseNorm;
    float mouseDist = length(mouseDelta);
    float mouseInfluence = smoothstep(1.5, 0.0, mouseDist);
    p += normalize(mouseDelta + vec2(0.001)) * mouseInfluence * 0.09;

    // Continuous slow drift vectors
    vec2 v1 = vec2(t * 0.040, t * 0.020);
    vec2 v2 = vec2(-t * 0.025, t * 0.035);

    // Layer 1 Domain Warp
    vec2 q = vec2(
      fbm(p + v1),
      fbm(p + vec2(4.2, 1.8) + v2)
    );

    // Layer 2 Domain Warp (creates the broad curved silk/smoke contours)
    vec2 r = vec2(
      fbm(p + 2.2 * q + vec2(1.8, 5.2) + vec2(t * 0.015, -t * 0.018)),
      fbm(p + 2.0 * q + vec2(6.1, 2.9) + vec2(-t * 0.018, t * 0.015))
    );

    // Pure composite FBM: organic volumetric fluid smoke (ZERO periodic lines or stripes!)
    float f = fbm(p + 2.4 * r);

    // Normalizing & contrast shaping
    f = clamp((f - 0.18) / 0.72, 0.0, 1.0);
    f = f * f * (3.0 - 2.0 * f);
    float folds = pow(f, uContrast);

    // Balanced left-to-right illumination matching reference:
    // Left side stays calm dark charcoal for text contrast (WCAG AAA),
    // center & right sweep into luminous smoky silver billows
    float leftCalm = 0.35 + 0.65 * smoothstep(-0.8, 0.3, p.x);
    float density = folds * leftCalm;

    // Color ramp matching walaszczyk.studio reference:
    vec3 color;
    if (density < 0.28) {
      float factor = density / 0.28;
      color = mix(uColorBase, uColorMidDark, smoothstep(0.0, 1.0, factor));
    } else if (density < 0.68) {
      float factor = (density - 0.28) / (0.68 - 0.28);
      color = mix(uColorMidDark, uColorMidLight, smoothstep(0.0, 1.0, factor));
    } else {
      float factor = (density - 0.68) / (1.0 - 0.68);
      color = mix(uColorMidLight, uColorHighlight, smoothstep(0.0, 1.0, factor));
    }

    // Apply tactile 35mm film grain
    float grain = animatedGrain(vUv, uTime);
    color += grain * uGrainStrength;

    // Ensure valid color range
    color = clamp(color, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;
