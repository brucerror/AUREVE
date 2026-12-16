import { test, expect } from "@playwright/test";

test("foundation page and health endpoint respond cleanly", async ({ page, request }) => {
  const healthRes = await request.get("/api/health");
  expect(healthRes.status()).toBe(200);
  const healthJson = await healthRes.json();
  expect(healthJson.data.status).toBe("ok");
  expect(healthJson.data.brand).toBe("AUREVE");

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en-MY");
  await expect(page.getByText("AUREVÉ").first()).toBeVisible();
});
