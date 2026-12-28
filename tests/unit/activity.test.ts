import { summarise, windowBefore } from "@/data/activity";
import snapshot from "@/data/activity-snapshot.json";

const commit = (message: string, date: string, repo = "someone/project") => ({
  commit: { message, author: { date } },
  repository: { full_name: repo },
});
// A Wednesday, so the last complete week ends on Sunday 20 December.
const now = new Date("2026-12-23T12:00:00Z");

test("the window is twelve complete weeks, Monday to Sunday", () => {
  expect(windowBefore(now)).toEqual({ from: "2026-09-28", to: "2026-12-20" });
});

test("a Monday starts a new week, so the window ends the day before", () => {
  expect(windowBefore(new Date("2026-12-21T00:30:00Z")).to).toBe("2026-12-20");
});

test("commits are counted by week, once each", () => {
  const activity = summarise(
    [
      commit("a", "2026-09-28T09:00:00.000+02:00"),
      commit("a", "2026-09-28T09:00:00.000+02:00"),
      commit("b", "2026-12-20T23:50:00.000+01:00"),
      commit("c", "2026-12-14T00:10:00.000+01:00"),
      commit("too late", "2026-12-21T08:00:00.000+01:00"),
    ],
    windowBefore(now),
  );
  expect(activity.weeks).toHaveLength(12);
  expect(activity.weeks[0]).toBe(1);
  expect(activity.weeks[11]).toBe(2);
  expect(activity.weeks.reduce((a, b) => a + b)).toBe(3);
});

test("the busiest and quietest days are named", () => {
  const days = ["14", "14", "15", "16", "16", "17", "18", "19", "20"];
  const activity = summarise(
    days.filter((d) => d !== "15").map((d, i) => commit(String(i), `2026-12-${d}T10:00:00.000+01:00`)),
    windowBefore(now),
  );
  expect(activity.busiest).toBe("Monday");
  expect(activity.quietest).toBe("Tuesday");
});

test("a commit copied to another repository counts once", () => {
  const date = "2026-12-14T10:00:00.000+01:00";
  const activity = summarise(
    [commit("add login", date, "school/area"), commit("add login\n\nmore detail", date, "me/area")],
    windowBefore(now),
  );
  expect(activity.weeks[11]).toBe(1);
});

test("commits to this website are left out", () => {
  const activity = summarise(
    [commit("a", "2026-12-14T10:00:00.000+01:00", "khushanmz05/my-portfolio")],
    windowBefore(now),
  );
  expect(activity.weeks[11]).toBe(0);
});

test("the saved figures hold twelve weekly totals and nothing about the repositories", () => {
  expect(Object.keys(snapshot).sort()).toEqual(["busiest", "from", "quietest", "to", "weeks"]);
  expect(snapshot.weeks).toHaveLength(12);
  expect(Date.parse(snapshot.to) - Date.parse(snapshot.from)).toBe(83 * 86_400_000);
});
