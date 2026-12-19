import { expect, test } from "@playwright/test";

test("shows the app's name and a greeting", async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 0, 1, 9));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Recipe Finder");
  await expect(page.getByText("Good morning")).toBeVisible();
});

test("fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
