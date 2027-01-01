/** Sort choices for the trainer cards, in menu order. */
export type TrainerSort = "name" | "cheats" | "versions";

export const TRAINER_SORTS: ReadonlyArray<readonly [TrainerSort, string]> = [
  ["name", "Name"],
  ["cheats", "Most cheats"],
  ["versions", "Most versions"],
];

/** Orders the cards without changing the list it is given. The list arrives in
 *  name order and sorting is stable, so games with equal counts stay in it. */
export function sortGroups<T extends { cheatCount: number; variants: readonly unknown[] }>(
  groups: readonly T[],
  by: TrainerSort,
): T[] {
  const out = [...groups];
  if (by === "cheats") out.sort((a, b) => b.cheatCount - a.cheatCount);
  else if (by === "versions") out.sort((a, b) => b.variants.length - a.variants.length);
  return out;
}
