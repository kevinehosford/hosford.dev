import { describe, expect, it } from 'vitest';
import { readingTime } from './readingTime';

const words = (n: number) => Array(n).fill('word').join(' ');

describe('readingTime', () => {
  it('returns 1 for empty text', () => {
    expect(readingTime('')).toBe(1);
  });

  it('returns 1 for one word', () => {
    expect(readingTime('hello')).toBe(1);
  });

  it('rounds up for 401 words', () => {
    expect(readingTime(words(401))).toBe(3);
  });
});
