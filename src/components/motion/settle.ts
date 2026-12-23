export type Point = { x: number; y: number };
export type Limits = { minX: number; maxX: number; minY: number; maxY: number };

/** How long a thrown card keeps its speed, in milliseconds. */
const GLIDE = 130;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

/** Where a card let go at `at` comes to rest. Velocity is in pixels per millisecond. */
export function settle(at: Point, velocity: Point, limits: Limits): Point {
  return {
    x: clamp(at.x + velocity.x * GLIDE, limits.minX, limits.maxX),
    y: clamp(at.y + velocity.y * GLIDE, limits.minY, limits.maxY),
  };
}
