import { expect, test } from "@playwright/test";

test("loads without errors or hydration mismatches", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Foundations" })
  ).toBeVisible();

  expect(errors).toEqual([]);
});

test("in-page navigation links move to their section", async ({ page }) => {
  await page.goto("/");
  // A click during hydration can be lost (seen in Firefox): wait until the calendars render
  await page.getByRole("grid").first().waitFor();

  await page
    .getByRole("navigation", { name: "Showcase sections" })
    .getByRole("link", { name: "Buttons" })
    .click();

  await expect(page).toHaveURL(/#buttons$/);
  await expect(page.getByRole("heading", { level: 2, name: "Buttons" })).toBeInViewport();
});

// axe dropped its duplicate-id rules, but a repeated id still breaks htmlFor and
// aria-describedby: a label then names the wrong field
for (const path of [
  "/",
  "/demo",
  "/demo/portfolio",
  "/demo/store",
  "/demo/cards"
] as const) {
  test(`ids are unique on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.locator("main").waitFor();

    const ids = await page
      .locator("[id]")
      .evaluateAll((elements) => elements.map((element) => element.id));
    const repeated = ids.filter((id, index) => ids.indexOf(id) !== index);

    expect(repeated).toEqual([]);
  });
}
