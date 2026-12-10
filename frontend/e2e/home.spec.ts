import { expect, test } from "@playwright/test";

test("exibe o catálogo de produtos", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "TODOS OS PRODUTOS" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /arroz branco 5kg/i })).toBeVisible();
  await expect(page.getByText("15 PRODUTOS")).toBeVisible();
});
