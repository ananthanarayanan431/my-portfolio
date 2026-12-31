import { describe, expect, it } from 'vitest';
import { SKILLS } from '../src/data/skills';
import { dropPositions, pileHeight } from '../src/lib/skills-pile';

const sizes = SKILLS.flatMap((g) => g.items).map((t) => ({ width: 32 + t.length * 8, height: 34 }));

describe('pileHeight', () => {
  it('grows as the box gets narrower', () => {
    expect(pileHeight(sizes, 320)).toBeGreaterThan(pileHeight(sizes, 700));
  });

  it('is 0 for a box with no width', () => {
    expect(pileHeight(sizes, 0)).toBe(0);
  });
});

describe('dropPositions', () => {
  it.each([280, 340, 700])('starts every pill above a %ipx box, inside its sides', (width) => {
    dropPositions(sizes, width).forEach((p, i) => {
      const { width: w, height: h } = sizes[i];
      expect(p.x - w / 2).toBeGreaterThanOrEqual(0);
      expect(p.x + w / 2).toBeLessThanOrEqual(width);
      expect(p.y + h / 2).toBeLessThanOrEqual(0);
    });
  });

  it('never overlaps two pills', () => {
    const points = dropPositions(sizes, 340);
    points.forEach((a, i) =>
      points.slice(i + 1).forEach((b, k) => {
        const j = i + 1 + k;
        const clear =
          Math.abs(a.x - b.x) >= (sizes[i].width + sizes[j].width) / 2 ||
          Math.abs(a.y - b.y) >= (sizes[i].height + sizes[j].height) / 2;
        expect(clear).toBe(true);
      }),
    );
  });
});
