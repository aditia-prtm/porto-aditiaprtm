/**
 * Silk & Satin Monochrome Shader Configuration & GLSL
 * 
 * Generates an organic, flowing fabric surface using domain-warped Fractal Brownian
 * Motion (FBM) with normal estimation, specular sheen, and animated film grain.
 */

export interface ShaderConfig {
  /** Animation drift speed (0.04 - 0.09 for slow, hypnotic silk motion) */
  speed: number;
  /** Strength of the animated analogue film grain overlay (0.0 - 0.15) */
  grainStrength: number;
  /** Mouse tracking lerp smoothing factor (0.01 - 0.1) */
  mouseLerp: number;
  /** Wave scale factor (higher = more visible folds and drapery) */
  waveScale: number;
  /** Contrast curve power for the satin folds */
  contrast: number;
  /** 4-stop monochrome palette [R, G, B] normalized 0.0 - 1.0 */
  colors: {
    base: [number, number, number];      // Deep obsidian void
    midDark: [number, number, number];   // Deep shadow fold
    midLight: [number, number, number];  // Silk body steel gray
    highlight: [number, number, number]; // Gleaming satin crest highlight
  };
}

export const DEFAULT_SHADER_CONFIG: ShaderConfig = {
  speed: 0.065,
  grainStrength: 0.04,
  mouseLerp: 0.045,
  waveScale: 1.15,
  contrast: 1.35,
  colors: {
    base: [0.04, 0.042, 0.048],        // #0a0a0c deep charcoal
    midDark: [0.14, 0.145, 0.165],     // #24252a shadow fold
    midLight: [0.42, 0.44, 0.49],      // #6b707d luminous satin body
    highlight: [0.88, 0.90, 0.94],     // #e0e6f0 radiant silver silk sheen
  },
};

export const VERTEX_SHADER = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

export const FRAGMENT_SHADER = /* glsl */ `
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

  // Smooth quintic interpolation noise for fluid, silky transitions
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

  // Directional rotation for diagonal fabric pleating
  vec2 rotate(vec2 p) {
    return vec2(p.x * 0.819 + p.y * 0.573, -p.x * 0.573 + p.y * 0.819);
  }

  // Smooth Fractal Brownian Motion (FBM) with 4 octaves
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.52;
    vec2 shift = vec2(31.4, 62.8);

    for (int i = 0; i < 4; i++) {
      value += amplitude * smoothNoise(p);
      p = rotate(p) * 2.02 + shift;
      amplitude *= 0.48;
    }
    return value;
  }

  // ---------------------------------------------------------
  // Domain Warped Satin Surface
  // ---------------------------------------------------------
  float satinPattern(vec2 uv, float t, vec2 mouse) {
    // Aspect-ratio correction: center origin & preserve natural proportions
    vec2 p = (uv - 0.5) * 2.0;
    p.x *= uResolution.x / uResolution.y;

    // Apply scale for visible draped fabric ripples
    p *= uWaveScale;

    // Subtle interactive mouse deflection
    vec2 mouseNorm = (mouse - 0.5) * 2.0;
    mouseNorm.x *= uResolution.x / uResolution.y;
    vec2 mouseDelta = p - mouseNorm;
    float mouseDist = length(mouseDelta);
    float mouseInfluence = smoothstep(1.5, 0.0, mouseDist);
    p += normalize(mouseDelta + vec2(0.001)) * mouseInfluence * 0.14;

    // Organic drift vectors
    vec2 v1 = vec2(t * 0.06, t * 0.03);
    vec2 v2 = vec2(-t * 0.04, t * 0.05);

    // Layer 1 domain warp (large sweeping flow)
    vec2 q = vec2(
      fbm(p + v1),
      fbm(p + vec2(4.2, 1.8) + v2)
    );

    // Layer 2 domain warp (creates diagonal satin ridges)
    vec2 r = vec2(
      fbm(p + 2.8 * q + vec2(1.8, 5.2) + vec2(t * 0.02, -t * 0.025)),
      fbm(p + 2.4 * q + vec2(6.1, 2.9) + vec2(-t * 0.025, t * 0.02))
    );

    // Final composite noise
    float f = fbm(p + 3.2 * r);

    // Sinusoidal drapery equation to produce clear satin ribbon folds
    float foldWaves = sin(f * 4.2 + (p.x * 0.35 + p.y * 0.65) * 2.5 + r.x * 2.0);
    foldWaves = 0.5 + 0.5 * foldWaves;

    // Contrast shaping
    return pow(foldWaves, uContrast);
  }

  // ---------------------------------------------------------
  // Film Grain Generator (dynamic per-frame analogue grain)
  // ---------------------------------------------------------
  float animatedGrain(vec2 uv, float t) {
    float frame = mod(t * 60.0, 1000.0);
    vec2 grainUv = uv * uResolution * 0.85;
    float noiseVal = fract(sin(dot(grainUv + vec2(frame * 17.13, frame * 37.49), vec2(12.9898, 78.233))) * 43758.5453);
    return (noiseVal - 0.5) * 2.0;
  }

  // ---------------------------------------------------------
  // Main Shading
  // ---------------------------------------------------------
  void main() {
    float t = uTime * uSpeed;

    // Compute satin fold height
    float height = satinPattern(vUv, t, uMouse);

    // Left-to-right editorial balance:
    // Left side (under the typography) stays deep charcoal for maximum contrast (7:1+),
    // while the center and right sweep into luminous silver satin folds and highlights.
    float rightLuminance = smoothstep(0.12, 0.70, vUv.x);
    height = mix(height * 0.22, height, rightLuminance);

    // Numerical gradient estimation for pseudo-normal lighting
    vec2 eps = vec2(3.0 / uResolution.y, 0.0);
    float hL = satinPattern(vUv - eps.xy, t, uMouse);
    float hR = satinPattern(vUv + eps.xy, t, uMouse);
    float hD = satinPattern(vUv - eps.yx, t, uMouse);
    float hU = satinPattern(vUv + eps.yx, t, uMouse);

    vec3 normal = normalize(vec3((hL - hR) * 3.5, (hD - hU) * 3.5, 1.0));

    // Directional light from top-right for silk luster
    vec3 lightDir = normalize(vec3(0.60, 0.70, 0.50));
    float diffuse = clamp(dot(normal, lightDir), 0.0, 1.0);

    // Specular highlight (anisotropic silk luster)
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfVec = normalize(lightDir + viewDir);
    float specular = pow(clamp(dot(normal, halfVec), 0.0, 1.0), 10.0) * 0.55;

    // Multi-stop monochrome color ramp
    vec3 color;
    if (height < 0.25) {
      float factor = height / 0.25;
      color = mix(uColorBase, uColorMidDark, smoothstep(0.0, 1.0, factor));
    } else if (height < 0.65) {
      float factor = (height - 0.25) / (0.65 - 0.25);
      color = mix(uColorMidDark, uColorMidLight, smoothstep(0.0, 1.0, factor));
    } else {
      float factor = (height - 0.65) / (1.0 - 0.65);
      color = mix(uColorMidLight, uColorHighlight, smoothstep(0.0, 1.0, factor));
    }

    // Blend lighting, specular silk sheen, and crest luster
    color += uColorHighlight * specular * (height * 0.75 + 0.25);
    color *= (0.75 + 0.40 * diffuse);

    // Apply animated analogue film grain
    float grain = animatedGrain(vUv, uTime);
    color += grain * uGrainStrength;

    // Ensure valid color range
    color = clamp(color, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;
