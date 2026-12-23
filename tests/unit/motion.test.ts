import { beatAt } from "@/components/motion/useBeats";
import { settle } from "@/components/motion/settle";
import { boardAfter, mateMoves } from "@/components/scenes/chess";
import { lines, revealTimes } from "@/components/scenes/terminal";

test("beatAt counts the beats that have passed", () => {
  expect(beatAt([0, 100, 300], 0)).toBe(1);
  expect(beatAt([0, 100, 300], 99)).toBe(1);
  expect(beatAt([0, 100, 300], 5000)).toBe(3);
});

const limits = { minX: -100, maxX: 50, minY: -40, maxY: 80 };

test("a thrown card carries on in the direction it was moving", () => {
  const rest = settle({ x: 0, y: 0 }, { x: 0.2, y: -0.1 }, limits);
  expect(rest.x).toBeGreaterThan(0);
  expect(rest.y).toBeLessThan(0);
});

test("a hard throw stops at the limits", () => {
  expect(settle({ x: 0, y: 0 }, { x: 99, y: 99 }, limits)).toEqual({ x: 50, y: 80 });
  expect(settle({ x: 0, y: 0 }, { x: -99, y: -99 }, limits)).toEqual({ x: -100, y: -40 });
});

test("a card dropped without speed stays where it was put", () => {
  expect(settle({ x: 12, y: 7 }, { x: 0, y: 0 }, limits)).toEqual({ x: 12, y: 7 });
});

test("typing reveals every character once, in order", () => {
  const characters = lines.reduce((sum, [who, text]) => sum + who.length + text.length, 0);
  expect(revealTimes).toHaveLength(characters);
  expect([...revealTimes].sort((a, b) => a - b)).toEqual(revealTimes);
  expect(revealTimes.at(-1)).toBeLessThan(5000);
});

test("the chess game ends in checkmate after a check", () => {
  expect(mateMoves.map((move) => move.verdict)).toEqual([
    "Nothing", "Nothing", "Check", "Nothing", "Checkmate",
  ]);
});

test("captured pieces leave the board and nothing shares a square", () => {
  for (let played = 0; played <= mateMoves.length; played++) {
    const squares = boardAfter(played).filter((p) => !p.captured).map((p) => p.square);
    expect(new Set(squares).size).toBe(squares.length);
  }
  const live = (n: number) => boardAfter(n).filter((p) => !p.captured).length;
  expect(live(0) - live(mateMoves.length)).toBe(3);
});

test("the final position is the mate", () => {
  const at = (square: string) =>
    boardAfter(mateMoves.length).find((p) => p.square === square && !p.captured)?.piece;
  expect([at("e7"), at("d5"), at("e5"), at("f7"), at("d1")]).toEqual(["♚", "♘", "♘", "♗", "♝"]);
});
