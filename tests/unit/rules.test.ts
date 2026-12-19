import { expect, test } from "vitest";
import { greeting } from "../../src/rules";

test("greets by time of day", () => {
  expect([0, 11, 12, 17, 18, 23].map(greeting)).toEqual([
    "Good morning",
    "Good morning",
    "Good afternoon",
    "Good afternoon",
    "Good evening",
    "Good evening",
  ]);
});
