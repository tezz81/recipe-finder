// The rules of the app. Nothing here touches the screen, so it is easy to test.

/** Ignores capitals, accents and apostrophes, so "shepherds" finds "Shepherd's". */
function simplify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase();
}

/** Does a recipe's name contain every word of the search, in any order? */
export function matchesSearch(name: string, search: string): boolean {
  const simpleName = simplify(name);
  return simplify(search)
    .split(/\s+/)
    .every((word) => simpleName.includes(word));
}

/** Describes how many recipes are showing. */
export function resultMessage(count: number): string {
  if (count === 0) return "No recipes found. Try a different word.";
  return count === 1 ? "1 recipe" : `${count} recipes`;
}
