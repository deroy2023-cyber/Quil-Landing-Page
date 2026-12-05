import { ShaderBackground, type ShaderPreset } from "./ShaderBackground";

/*
 * Quil section backgrounds, built on the 21st.dev "Waves" shader.
 * Each preset differs in band direction, palette, texture and drift so the
 * page never repeats the same picture: colours come from tokens.css plus the
 * letterhead navy used in the step scenes.
 */
const presets = {
  /* How it works: dusk rising behind the step animations, kept dim so the scenes read on top */
  stage: {
    colors: ["#d2ae78", "#c58aa7", "#6b5fa6", "#2d3d6b", "#191b2e", "#121110"],
    direction: 0,
    scale: 1.8,
    intensity: 0.55,
    warp: 0.06,
    drift: 0.12,
    brightness: -0.08,
    vignette: 0.45,
    grain: 0.06,
    oklab: true,
    timeScale: -0.55,
  },
  /* What it does: ink on letterhead, diagonal and busy, like a page being written */
  letterhead: {
    colors: ["#0b0f22", "#1e2a52", "#3d5a9e", "#8f9fba", "#e9e3f6", "#a698cc"],
    direction: 2.35,
    scale: 1.4,
    intensity: 0.85,
    warp: 0.18,
    detail: 2,
    drift: 0.1,
    vignette: 0.35,
    grain: 0.07,
    oklab: true,
    timeScale: 0.45,
  },
  /* Local by design: long, calm horizontal swells, green into straw */
  sage: {
    colors: ["#0b1510", "#1f4630", "#4f8a64", "#8fb39a", "#c9b77a", "#f1ead6"],
    direction: Math.PI / 2,
    scale: 2.6,
    intensity: 0.35,
    warp: 0.1,
    rotate: 0.6,
    drift: 0.14,
    vignette: 0.3,
    grain: 0.07,
    oklab: true,
    timeScale: -0.35,
  },
  /* Closing panel: wax seal glowing up from the bottom edge */
  ink: {
    colors: ["#121110", "#2a1a12", "#5a3424", "#9b5a4a", "#c58aa7", "#d2ae78"],
    direction: Math.PI,
    scale: 2.2,
    intensity: 0.65,
    warp: 0.08,
    drift: 0.1,
    vignette: 0.45,
    grain: 0.06,
    oklab: true,
    timeScale: 0.5,
  },
} satisfies Record<string, ShaderPreset>;

export type BrandWaveVariant = keyof typeof presets;

export default function BrandWave({ variant }: { variant: BrandWaveVariant }) {
  return (
    <div className="wave-bg" aria-hidden="true">
      <ShaderBackground preset={presets[variant]} />
    </div>
  );
}
