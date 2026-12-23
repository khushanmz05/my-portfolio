export type Verdict = "Nothing" | "Check" | "Checkmate";

/** Legal's mate from move five, with White's knight about to take on e5. */
const opening: Record<string, string> = {
  a8: "♜", b8: "♞", d8: "♛", e8: "♚", f8: "♝", g8: "♞", h8: "♜",
  a7: "♟", b7: "♟", c7: "♟", f7: "♟", h7: "♟", d6: "♟", g6: "♟", e5: "♟",
  g4: "♝", c4: "♗", e4: "♙", c3: "♘", f3: "♘",
  a2: "♙", b2: "♙", c2: "♙", d2: "♙", f2: "♙", g2: "♙", h2: "♙",
  a1: "♖", c1: "♗", d1: "♕", e1: "♔", h1: "♖",
};

export const mateMoves: { from: string; to: string; verdict: Verdict }[] = [
  { from: "f3", to: "e5", verdict: "Nothing" },
  { from: "g4", to: "d1", verdict: "Nothing" },
  { from: "c4", to: "f7", verdict: "Check" },
  { from: "e8", to: "e7", verdict: "Nothing" },
  { from: "c3", to: "d5", verdict: "Checkmate" },
];

export type Placed = {
  /** Starting square, which identifies the piece for the whole game. */
  id: string;
  piece: string;
  square: string;
  captured: boolean;
};

export function boardAfter(played: number): Placed[] {
  const pieces = Object.entries(opening).map(([square, piece]) => ({
    id: square,
    piece,
    square,
    captured: false,
  }));
  for (const { from, to } of mateMoves.slice(0, played)) {
    const on = (square: string) =>
      pieces.find((p) => p.square === square && !p.captured);
    const mover = on(from)!;
    const taken = on(to);
    if (taken) taken.captured = true;
    mover.square = to;
  }
  return pieces;
}
