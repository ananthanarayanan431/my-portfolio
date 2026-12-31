export interface Size {
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

/** Open space above the pile, for the toggle and for throwing pills around. */
const HEADROOM = 190;
/** Tilted pills leave gaps, so a pile is taller than its pills' area alone. */
const PACKING = 1.25;
const GAP = 8;

/** Height of the box that holds the loose pile at a given width. */
export function pileHeight(sizes: Size[], width: number): number {
  if (width <= 0) return 0;
  const area = sizes.reduce((sum, s) => sum + s.width * s.height, 0);
  return Math.round(Math.max(320, (area / width) * PACKING + Math.min(HEADROOM, width * 0.45)));
}

/**
 * Starting centers for the drop: rows of pills stacked above the box (negative y),
 * so nothing overlaps when it starts falling. Earlier sizes land first.
 */
export function dropPositions(sizes: Size[], width: number): Point[] {
  const points: Point[] = [];
  let x = GAP;
  let row = 0;
  for (const s of sizes) {
    if (x > GAP && x + s.width + GAP > width) {
      row += 1;
      // Offset alternate rows so pills don't land in neat columns.
      x = row % 2 ? GAP * 4 : GAP;
      if (x + s.width + GAP > width) x = GAP;
    }
    points.push({ x: x + s.width / 2, y: -(row + 1) * (s.height * 1.6) });
    x += s.width + GAP;
  }
  return points;
}
