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
  speed: 0.065,
  grainStrength: 0.04,
  mouseLerp: 0.045,
  waveScale: 1.15,
  contrast: 1.35,
  maxDpr: 2,
  colors: {
    base: [0.04, 0.042, 0.048],        // #0a0a0c deep obsidian charcoal
    midDark: [0.14, 0.145, 0.165],     // #24252a shadow fold
    midLight: [0.42, 0.44, 0.49],      // #6b707d luminous satin body
    highlight: [0.88, 0.90, 0.94],     // #e0e6f0 radiant silver silk sheen
  },
};

