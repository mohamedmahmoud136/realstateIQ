import { expect, test } from "@playwright/test";

for (const width of [390, 768, 1536]) {
  test(`Investment interactions and layout at ${width}px`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", msg => {
      if (msg.type() === "error") errors.push(msg.location().url + " " + msg.text());
    });
    page.on("response", response => {
      if (response.status() >= 400) errors.push(response.url());
    });
    page.on("requestfailed", request => {
      if (request.failure()?.errorText !== "net::ERR_ABORTED") errors.push(request.url());
    });
    await page.setViewportSize({ width, height: 1024 });
    await page.goto("/");
    await page.getByRole("link", { name: "Investment", exact: true }).click();
    await expect(page).toHaveURL(/\/investment$/);
    const cards = page.getByRole("article");
    await expect(cards).toHaveCount(3);
    await expect(page.getByText("DEMO", { exact: true }).first()).toBeVisible();
    const first = cards.first();
    const heart = first.getByRole("button", { name: /Shortlist/ });
    await heart.click();
    await expect(heart).toHaveAttribute("aria-pressed", "true");
    await heart.click();
    await expect(heart).toHaveAttribute("aria-pressed", "false");
    await first.getByText("View Details").click();
    await expect(first.getByText("EGP 902,500")).toBeVisible();
    await first.getByText("Hide Details").click();
    await page.getByText("View All Investments").click();
    await expect(cards).toHaveCount(4);
    await page.getByText("Show Featured").click();
    await expect(cards).toHaveCount(3);
    for (const dir of ["ltr", "rtl"]) {
      if (dir === "rtl") {
        await page.getByRole("button", { name: "Switch language to Arabic" }).click();
        await expect(page.locator("h1")).toHaveText("فرص الاستثمار في أسيوط");
      }
      await expect(page.locator("html")).toHaveAttribute("dir", dir);
      for (const image of await page.locator("main img:visible").all()) {
        await image.evaluate((img: HTMLImageElement) => img.decode());
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({ path: testInfo.outputPath(dir + ".png"), fullPage: true });
    }
    expect(errors).toEqual([]);
  });
}
