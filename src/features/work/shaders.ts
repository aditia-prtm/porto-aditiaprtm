/**
 * GLSL Shaders for Work WebGL Reels Showcase
 * 
 * 1. 100% Edge-to-edge photo plane (NO background panel, NO inset padding).
 * 2. True large-cylinder curvature:
 *    - Quadratic forward displacement: p.z += (uBaseBendZ + uVelBendZ * abs(uVelocity)) * nx * nx
 *    - Arc height expansion: p.y += (uBaseBendY + uVelBendY * abs(uVelocity)) * nx * nx * sign(p.y)
 * 3. Proportional UV cover-fit: preserves aspect ratio 16:10 without distortion or letterboxing.
 * 4. Velocity-based RGB split proportional to distance from center screen.
 * 5. 100% Pure color pass-through (toneMapped: false, NoColorSpace) for zero color degradation.
 */

export const workVertexShader = /* glsl */ `
  uniform float uHalfW;      // viewportW / 2 (px)
  uniform float uD;          // camera distance (px)
  uniform float uDeadPx;     // planeW / 2 + gap (px)
  uniform float uFlareLen;   // 0.40 * planeW (px)
  uniform float uPow;        // curvature exponent (2.0)
  uniform float uSBase;      // base scale curve (desktop: 0.07, mobile: 0.04)
  uniform float uSFlare;     // edge flare scale (desktop: 0.42, mobile: 0.30)
  uniform float uLift;       // upward lift at edges (0.17 * planeH desktop, 0.12 * planeH mobile)
  uniform float uVelBoost;   // 1.0 + VEL_GAIN * clamp(abs(velocity), 0.0, 1.0)

  varying vec2 vUv;
  varying float vDistX;

  void main() {
    vUv = uv;

    vec4 w = modelMatrix * vec4(position, 1.0);

    float a = min(abs(w.x / uHalfW), 1.6);
    float t = max(abs(w.x) - uDeadPx, 0.0) / uFlareLen;
    float f = pow(t, uPow);

    float sMul = 1.0 + uSBase * a * a + uSFlare * f * uVelBoost;

    w.z += uD * (1.0 - 1.0 / sMul);
    w.y += uLift * f * uVelBoost;

    vDistX = w.x / uHalfW;

    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

export const workFragmentShader = /* glsl */ `
  precision highp float;

  uniform sampler2D uTexture;
  uniform float uVelocity;
  uniform float uRgbSplit;
  uniform vec2 uPlaneRes;
  uniform vec2 uImageRes;
  uniform vec2 uFocus;       // Crop focus point [0..1, 0..1], default [0.5, 0.35]

  varying vec2 vUv;
  varying float vDistX;

  vec2 getCoverUv(vec2 uv, vec2 planeRes, vec2 imageRes, vec2 focus) {
    float rs = planeRes.x / planeRes.y;
    float ri = imageRes.x / imageRes.y;
    vec2 ratio = vec2(
      min(rs / ri, 1.0),
      min((planeRes.y / planeRes.x) / (imageRes.y / imageRes.x), 1.0)
    );
    return vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * focus.x,
      uv.y * ratio.y + (1.0 - ratio.y) * focus.y
    );
  }

  void main() {
    vec2 coverUv = getCoverUv(vUv, uPlaneRes, uImageRes, uFocus);

    // Velocity-based RGB split proportional to distance from center screen
    float rgbShift = uVelocity * uRgbSplit * vDistX;

    float r = texture2D(uTexture, clamp(coverUv + vec2(rgbShift, 0.0), 0.0, 1.0)).r;
    float g = texture2D(uTexture, coverUv).g;
    float b = texture2D(uTexture, clamp(coverUv - vec2(rgbShift, 0.0), 0.0, 1.0)).b;

    // 100% Pure, un-dimmed color pass-through (No multipliers, No tone-mapping shift)
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;
