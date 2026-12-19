import { expect, test } from "vitest";
import { matchesSearch, resultMessage } from "../../src/rules";

test("an empty search matches everything", () => {
  expect(matchesSearch("Tomato soup", "")).toBe(true);
  expect(matchesSearch("Tomato soup", "   ")).toBe(true);
});

test("matches part of a name, ignoring capitals and extra spaces", () => {
  expect(matchesSearch("Tomato soup", " SOU ")).toBe(true);
  expect(matchesSearch("Tomato soup", "curry")).toBe(false);
});

test("needs every word, in any order", () => {
  expect(matchesSearch("Tomato soup", "soup tomato")).toBe(true);
  expect(matchesSearch("Tomato soup", "soup lentil")).toBe(false);
});

test("ignores accents and apostrophes", () => {
  expect(matchesSearch("Crème brûlée", "creme brulee")).toBe(true);
  expect(matchesSearch("Shepherd's pie", "shepherds")).toBe(true);
  expect(matchesSearch("Shepherd's pie", "shepherd’s")).toBe(true);
});

test("describes the number of results", () => {
  expect([0, 1, 2].map(resultMessage)).toEqual([
    "No recipes found. Try a different word.",
    "1 recipe",
    "2 recipes",
  ]);
});
