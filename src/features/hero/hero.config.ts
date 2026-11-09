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
  grainStrength: 0.075,
  mouseLerp: 0.045,
  waveScale: 0.75,
  contrast: 1.55,
  maxDpr: 2,
  colors: {
    base: [0.065, 0.068, 0.072],       // #111112 deep obsidian velvet
    midDark: [0.12, 0.122, 0.125],     // #1f1f20 deep graphite valley
    midLight: [0.28, 0.28, 0.275],     // #474746 warm smoke gray
    highlight: [0.48, 0.475, 0.455],   // #7a7974 warm luminous silver mist
  },
};
