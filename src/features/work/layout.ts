/**
 * Centralized Layout System for Work WebGL Showcase Carousel
 * Computes responsive metrics for both desktop and mobile viewports.
 */

export const MOBILE_ASPECT = 6 / 5; // 0.8
export const DESKTOP_ASPECT = 16 / 9;

export interface WorkLayoutMetrics {
  isMobile: boolean;
  isLandscapeShort: boolean;
  vw: number;
  vh: number;
  D: number;
  fov: number;
  planeW: number;
  planeH: number;
  gap: number;
  pitch: number; // planeW + gap
  centerY: number;
  deadPx: number;
  flareLen: number;
  lift: number;
  segX: number;
  segY: number;
  aspect: number;
  uSBase: number;
  uSFlare: number;
  uPow: number;
}

export function getLayout(vw: number, vh: number, cameraD = 800): WorkLayoutMetrics {
  const isLandscapeShort = vw >= 768 && vh < 520;
  const isMobile = vw < 768;

  let planeW: number;
  let planeH: number;
  let gap: number;
  let pitch: number;
  let centerY: number;
  let deadPx: number;
  let flareLen: number;
  let lift: number;
  let segX: number;
  let segY: number;
  let aspect: number;
  let uSBase: number;
  let uSFlare: number;
  const uPow = 2.0;

  if (isMobile) {
    aspect = MOBILE_ASPECT;
    // For landscape aspect (aspect >= 1.0), give planeW ~80% vw so card remains prominent
    const targetW = aspect >= 1.0 ? 0.80 * vw : 0.74 * vw;
    planeH = Math.min(0.50 * vh, targetW / aspect);
    planeW = planeH * aspect;
    gap = 0.04 * vw;
    pitch = planeW + gap;

    // Vertical composition: Header (~96px) and Counter (~24px)
    // Center offset = -(96 - 24) / 2 = -36px to align perfectly with centered flex spacer
    centerY = -36;

    deadPx = planeW / 2 + gap;
    flareLen = 0.40 * planeW;
    lift = 0.12 * planeH;
    segX = 64;
    segY = 16;
    uSBase = 0.04;
    uSFlare = 0.30;
  } else if (isLandscapeShort) {
    aspect = DESKTOP_ASPECT;
    planeH = Math.min(0.50 * vh, 0.526 * vw * (9 / 16));
    planeW = planeH * aspect;
    gap = 0.029 * vw;
    pitch = planeW + gap;
    centerY = -0.02 * vh;
    deadPx = planeW / 2 + gap;
    flareLen = 0.40 * planeW;
    lift = 0.17 * planeH;
    segX = 128;
    segY = 24;
    uSBase = 0.07;
    uSFlare = 0.42;
  } else {
    // Mode desktop (vw >= 768, vh >= 520)
    aspect = DESKTOP_ASPECT;
    planeW = 0.526 * vw;
    planeH = planeW * (9 / 16);
    gap = 0.029 * vw;
    pitch = planeW + gap;
    centerY = -0.052 * vh;
    deadPx = planeW / 2 + gap;
    flareLen = 0.40 * planeW;
    lift = 0.17 * planeH;
    segX = 128;
    segY = 24;
    uSBase = 0.07;
    uSFlare = 0.42;
  }

  // Camera perspective (1 unit = 1 px trick)
  const fov = 2 * Math.atan((vh * 0.5) / cameraD) * (180 / Math.PI);

  return {
    isMobile,
    isLandscapeShort,
    vw,
    vh,
    D: cameraD,
    fov,
    planeW,
    planeH,
    gap,
    pitch,
    centerY,
    deadPx,
    flareLen,
    lift,
    segX,
    segY,
    aspect,
    uSBase,
    uSFlare,
    uPow,
  };
}
