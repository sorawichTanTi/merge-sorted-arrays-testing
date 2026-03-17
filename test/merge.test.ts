import { merge } from '../src/merge';

describe('merge function', () => {
  it('merge(1)', () => {
    expect(merge([9, 7, 5], [1, 3, 8], [2, 6])).toEqual([
      1, 2, 3, 5, 6, 7, 8, 9,
    ]);
  });

  it('merge(2): with duplicates', () => {
    expect(merge([9, 7, 5], [1, 5, 8], [5, 6])).toEqual([
      1, 5, 5, 5, 6, 7, 8, 9,
    ]);
  });

  it('merge(3): with negative numbers', () => {
    expect(merge([3, 0, -2], [-5, -1], [-3, 2])).toEqual([
      -5, -3, -2, -1, 0, 2, 3,
    ]);
  });

  it('merge(4): empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('merge(5): single element arrays', () => {
    expect(merge([5], [1], [3])).toEqual([1, 3, 5]);
  });

  it('merge(6): large arrays', () => {
    const array1000to1 = Array.from({ length: 1000 }, (_, i) => 1000 - i);
    const array0to999 = Array.from({ length: 1000 }, (_, i) => i);
    const array1000to1999 = Array.from({ length: 1000 }, (_, i) => i + 1000);

    const result = merge(array1000to1, array0to999, array1000to1999);

    expect(result.length).toBe(3000);
    expect(result[0]).toBe(0);
    expect(result[result.length - 1]).toBe(1999);
  });

  it('merge(7): mixed ranges', () => {
    expect(merge([100, 50, 0], [-10, 20], [5, 60])).toEqual([
      -10, 0, 5, 20, 50, 60, 100,
    ]);
  });

  it('merge(8): some empty arrays', () => {
    expect(merge([1], [], [4,5,6])).toEqual([1, 4, 5, 6]);
  });
});