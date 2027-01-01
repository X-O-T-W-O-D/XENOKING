import { describe, expect, it } from "vitest";
import { sortGroups } from "./sort";

const g = (game: string, cheatCount: number, versions: number) => ({
  game,
  cheatCount,
  variants: Array.from({ length: versions }),
});
const list = [g("Alpha", 3, 1), g("Beta", 9, 2), g("Gamma", 3, 5), g("Delta", 0, 2)];
const names = (by: Parameters<typeof sortGroups>[1]) => sortGroups(list, by).map((x) => x.game);

describe("sortGroups", () => {
  it("keeps the given order for name", () => {
    expect(names("name")).toEqual(["Alpha", "Beta", "Gamma", "Delta"]);
  });

  it("puts the most cheats first and keeps ties in order", () => {
    expect(names("cheats")).toEqual(["Beta", "Alpha", "Gamma", "Delta"]);
  });

  it("puts the most versions first and keeps ties in order", () => {
    expect(names("versions")).toEqual(["Gamma", "Beta", "Delta", "Alpha"]);
  });

  it("leaves the list it was given alone", () => {
    sortGroups(list, "cheats");
    expect(list.map((x) => x.game)).toEqual(["Alpha", "Beta", "Gamma", "Delta"]);
  });
});
