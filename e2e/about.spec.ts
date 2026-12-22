import { expect, test } from "@playwright/test";

for (const width of [390, 768, 1536]) {
  test(`About navigation and bilingual layout at ${width}px`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`${msg.location().url} ${msg.text()}`);
    });
    page.on("requestfailed", (request) => {
      if (request.failure()?.errorText !== "net::ERR_ABORTED") errors.push(request.url());
    });
    page.on("response", (response) => {
      if (response.status() >= 400) errors.push(response.url());
    });

    await page.setViewportSize({ width, height: 1024 });
    await page.goto("/");
    await page.getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about$/);
    const main = page.getByRole("main");
    for (const lang of ["en", "ar"]) {
      if (lang === "ar") {
        await page.getByRole("button", { name: "Switch language to Arabic" }).click();
      }
      await expect(page.locator("html")).toHaveAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      await expect(main.locator("h1")).toHaveText(lang === "ar" ? "عن EstateIQ" : "About EstateIQ");
      await expect(main.locator("h2")).toHaveCount(4);
      await expect(main.getByRole("listitem")).toHaveCount(4);
      await expect(main.locator("img")).toHaveCount(2);
      for (const image of await main.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((element: HTMLImageElement) => element.decode());
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({ path: testInfo.outputPath(`about-${lang}.png`), fullPage: true });
    }
    expect(errors).toEqual([]);
  });
}
