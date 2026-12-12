export type CelRiftQuality = 'auto' | 'high' | 'balanced' | 'low';
export type CelRiftPreset = 'classic' | 'gentle' | 'energetic';
export interface CelRiftDiagnostics {
  readonly now: number;
  readonly running: boolean;
  readonly frameCallbacks: number;
  readonly pendingTimers: number;
  readonly activeLayers: number;
  readonly activeEffects: number;
  readonly cachedLettering: number;
  readonly cachedPixels: number;
  readonly qualityMode: CelRiftQuality;
  readonly qualityLevel: Exclude<CelRiftQuality, 'auto'>;
  readonly pixelRatio: number;
  readonly callbackErrors: number;
}
export interface CelRiftEngine {
  readonly version: number;
  paused: boolean;
  readonly calm: boolean;
  readonly now: number;
  advance(dt: number): void;
  later(ms: number, callback: () => void): () => void;
  diagnostics(): CelRiftDiagnostics;
  setQuality(mode: CelRiftQuality): boolean;
  setPreset(name: CelRiftPreset): boolean;
  readonly presets: Readonly<Record<CelRiftPreset, Readonly<{fxScale: number; stiffness: number; onTwos: boolean; sfxSize: number}>>>;
  paint(name: string, options?: { col?: string; edge?: string; dots?: boolean }): HTMLCanvasElement | false | null;
  define(tag: string, constructor: CustomElementConstructor): void;
  registerWords(dict: Record<string, [number, number, string]>): void;
}
declare global {
  interface Window {
    CelRiftFX?: CelRiftEngine;
  }
}
