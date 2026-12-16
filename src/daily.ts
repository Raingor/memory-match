import { type Level } from './engine';

export function utc8DateKey(date = new Date()): string {
  return new Date(date.getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function dailyRandom(level: Level, day = utc8DateKey()): () => number {
  let seed = 2166136261;
  for (const character of `memory-match:${day}:${level}`) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619);
  return () => {
    seed += 0x6d2b79f5;
    let value = Math.imul(seed ^ (seed >>> 15), seed | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function challengeKey(base: string, daily: boolean, day: string): string {
  return daily ? `${base}:daily:${day}` : base;
}
