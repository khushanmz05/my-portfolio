export const lines = [
  ["$", "sensai --model llama3.2:1b"],
  ["you", "Summarise my project notes"],
  ["sensai", "Reading workspace/project_notes.md"],
  ["sensai", "Python, SQLite, FastAPI"],
] as const;

/** When each character appears, in milliseconds. People type; Sensai streams. */
export const revealTimes: readonly number[] = (() => {
  const times: number[] = [];
  let now = 0;
  for (const [who, text] of lines) {
    const reply = who === "sensai";
    for (let i = 0; i < who.length; i++) times.push(now);
    if (reply) now += 380;
    for (let i = 0; i < text.length; i++) {
      if (!reply || i % 4 === 0) now += reply ? 24 : 30;
      times.push(now);
    }
    now += 180;
  }
  return times;
})();
