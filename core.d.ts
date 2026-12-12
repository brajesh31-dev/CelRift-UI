export interface CelRiftEngine {
  readonly version: number;
  paused: boolean;
  readonly calm: boolean;
  readonly now: number;
  advance(dt: number): void;
  define(tag: string, constructor: CustomElementConstructor): void;
  registerWords(dict: Record<string, [number, number, string]>): void;
}
declare global {
  interface Window {
    CelRiftFX?: CelRiftEngine;
  }
}
