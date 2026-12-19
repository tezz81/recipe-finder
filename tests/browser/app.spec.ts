import { expect, test } from "@playwright/test";

test("shows the app's name and every recipe", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Recipe Finder");
  await expect(page.getByRole("status")).toHaveText("16 recipes");
  await expect(page.locator("summary:visible")).toHaveCount(16);
});

test("narrows the list while typing and restores it when cleared", async ({ page }) => {
  await page.goto("/");
  const search = page.getByLabel("Search recipes by name");
  await search.pressSequentially("soup");
  await expect(page.locator("summary:visible")).toHaveText([
    "Leek and potato soup",
    "Red lentil soup",
    "Tomato soup",
  ]);
  await expect(page.getByRole("status")).toHaveText("3 recipes");
  await search.clear();
  await expect(page.locator("summary:visible")).toHaveCount(16);
});

test("says when nothing matches", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search recipes by name").fill("zzz");
  await expect(page.locator("summary:visible")).toHaveCount(0);
  await expect(page.getByRole("status")).toContainText("No recipes found");
});

test("opens a recipe using only the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search recipes by name").fill("pancakes");
  await expect(page.getByText("300 ml milk")).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(page.locator("summary", { hasText: "Pancakes" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByText("300 ml milk")).toBeVisible();
  await expect(page.getByText("Whisk the flour")).toBeVisible();
});

test("fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await page.getByText("Shepherd's pie").click();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
