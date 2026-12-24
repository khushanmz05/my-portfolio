import { afterEach, vi } from "vitest";
import { getActivity, summarise, windowBefore } from "@/data/activity";
import snapshot from "@/data/activity-snapshot.json";

const commit = (sha: string, date: string) => ({ sha, commit: { author: { date } } });
// A Wednesday, so the last complete week ends on Sunday 20 December.
const now = new Date("2026-12-23T12:00:00Z");

afterEach(() => vi.unstubAllGlobals());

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

test("when GitHub refuses, the saved figures are used", async () => {
  vi.stubGlobal("fetch", async () => new Response("{}", { status: 403 }));
  expect(await getActivity(now)).toEqual(snapshot);
});

test("an incomplete answer from GitHub is not trusted", async () => {
  vi.stubGlobal("fetch", async () =>
    Response.json({ total_count: 260, incomplete_results: true, items: [commit("a", "2026-12-14T10:00:00Z")] }),
  );
  expect(await getActivity(now)).toEqual(snapshot);
});

test("every page of results is read", async () => {
  const items = Array.from({ length: 130 }, (_, i) => commit(String(i), "2026-12-16T10:00:00.000+01:00"));
  vi.stubGlobal("fetch", async (url: string) => {
    const page = Number(new URL(url).searchParams.get("page"));
    return Response.json({ total_count: 130, incomplete_results: false, items: items.slice((page - 1) * 100, page * 100) });
  });
  expect((await getActivity(now)).weeks[11]).toBe(130);
});
