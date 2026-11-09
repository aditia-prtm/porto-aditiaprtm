export interface HeroBackgroundConfig {
  speed: number;
  grainStrength: number;
  mouseLerp: number;
  waveScale: number;
  contrast: number;
  maxDpr: number;
  colors: {
    base: [number, number, number];
    midDark: [number, number, number];
    midLight: [number, number, number];
    highlight: [number, number, number];
  };
}

export const heroConfig: HeroBackgroundConfig = {
  speed: 0.05,
  grainStrength: 0.05,
  mouseLerp: 0.045,
  waveScale: 0.65,
  contrast: 1.0,
  maxDpr: 2,
  colors: {
    base: [0.05, 0.05, 0.05],       // #0d0d0d deep neutral black
    midDark: [0.12, 0.12, 0.12],   // #1f1f1f neutral graphite
    midLight: [0.24, 0.24, 0.24],   // #3d3d3d soft neutral gray
    highlight: [0.42, 0.42, 0.42], // #6b6b6b luminous neutral silver
  },
};
