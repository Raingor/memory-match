import { describe, expect, it } from 'vitest';
import { challengeKey, dailyRandom, utc8DateKey } from './daily';
import { createGame, flip, resolve, LEVELS } from './engine';

describe('daily memory match', () => {
  it('uses UTC+8 and isolates daily records from classic records', () => {
    expect(utc8DateKey(new Date('2026-12-14T15:59:59Z'))).toBe('2026-12-14');
    expect(utc8DateKey(new Date('2026-12-14T16:00:00Z'))).toBe('2026-12-15');
    expect(challengeKey('save', false, '2026-12-15')).toBe('save');
    expect(challengeKey('save', true, '2026-12-15')).toBe('save:daily:2026-12-15');
  });
  it('replays the same valid pairs for every difficulty and changes daily', () => {
    for (const level of LEVELS) {
      const first = createGame(level, dailyRandom(level, '2026-12-15'));
      expect(first).toEqual(createGame(level, dailyRandom(level, '2026-12-15')));
      expect(first.cards).not.toEqual(createGame(level, dailyRandom(level, '2026-12-16')).cards);
      for (let symbol = 0; symbol < level; symbol++) expect(first.cards.filter(card => card.symbol === symbol)).toHaveLength(2);
    }
  });
  it('counts a resolved mismatch once and keeps matches separate', () => {
    let game = createGame(6, () => 0.999999);
    game = resolve(flip(flip(game, 0), 1));
    expect(game.mistakes).toBe(1);
    expect(game.moves).toBe(1);
    game = resolve(flip(flip(game, 0), 6));
    expect(game.mistakes).toBe(1);
    expect(game.pairs).toBe(1);
    expect(game.moves).toBe(2);
  });
});
