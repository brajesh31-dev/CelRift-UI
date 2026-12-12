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
export interface CelRiftMotionTune {
  fxScale: number;
  stiffness: number;
  onTwos: boolean;
  sfxSize: number;
  accent: string;
  theme: 'Classic Paper' | 'Manga Ink';
}
export interface CelRiftSpring {
  x: number; v: number; to: number; k: number; d: number;
  step(dt: number): number;
}
export interface CelRiftEffect {
  t: number;
  life: number;
  dead?: boolean;
  draw: CelRiftDraw;
}
export type CelRiftDraw = (progress: number, elapsed: number) => void;
export interface CelRiftLayer {
  c: HTMLCanvasElement | null;
  g: CanvasRenderingContext2D | null;
  live: CelRiftEffect[];
  dirty: boolean;
}
export interface CelRiftBaseElement extends HTMLElement {
  readonly root: ShadowRoot;
  readonly ready?: boolean;
  render(): string;
  setup(): void;
  frame(dt: number): void;
  backLayer(): CelRiftLayer;
  focusControl(options?: FocusOptions): boolean;
  $<T extends Element = HTMLElement>(selector: string): T | null;
  $<T extends Element = HTMLElement>(selector: string): T[];
  emit(type: string, detail?: unknown): void;
}
export type CelRiftWord = [number, number, string];
export interface CelRiftBounds { x: number; y: number; w: number; h: number }
export interface CelRiftBurstOptions { r?: number; spikes?: number; life?: number; layer?: CelRiftLayer }
export interface CelRiftPuffOptions { n?: number; size?: number; vx?: number; vy?: number; life?: number; spread?: number; layer?: CelRiftLayer }
export interface CelRiftSlashOptions { len?: number; ang?: number; life?: number; thick?: number; col?: string; flip?: number }
export interface CelRiftLetteringOptions { size?: number; rot?: number; life?: number; col?: string; edge?: string; dots?: boolean }

export interface CelRiftEngine {
  readonly tune: CelRiftMotionTune;
  readonly words: Readonly<Record<string, CelRiftWord>>;
  readonly Spring: new (x?: number, stiffness?: number, damping?: number) => CelRiftSpring;
  readonly Base: new () => CelRiftBaseElement;
  applyTune(): void;
  at(el: Element, fx?: number, fy?: number): CelRiftBounds;
  add(life: number, draw: CelRiftDraw, layer?: CelRiftLayer): CelRiftEffect;
  persist(draw: CelRiftDraw, layer?: CelRiftLayer): CelRiftEffect;
  burst(x: number, y: number, options?: CelRiftBurstOptions): void;
  puff(x: number, y: number, options?: CelRiftPuffOptions): void;
  slash(x: number, y: number, options?: CelRiftSlashOptions): void;
  sfx(name: string, x: number, y: number, options?: CelRiftLetteringOptions): void;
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
