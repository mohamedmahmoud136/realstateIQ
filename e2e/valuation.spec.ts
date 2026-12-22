import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

for (const width of [390, 768, 1536]) {
  test(`Valuation demo at ${width}px`, async ({ page }, testInfo) => {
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
    await page.getByRole("link", { name: width === 768 ? "Estimate Your Property" : "AI Valuation", exact: true }).click();
    await expect(page).toHaveURL(/\/ai-valuation$/);
    await expect(page.getByText("2,295,000 – 2,445,000")).toBeVisible();
    await page.locator("main img").evaluate((img: HTMLImageElement) => img.decode());
    const area = page.locator("#area");
    await expect(area).toHaveValue("150");
    const submit = page.getByRole("button", { name: "Calculate Demo Range" });
    for (const dir of ["ltr", "rtl"]) {
      if (dir === "rtl") {
        await page.getByRole("button", { name: "Switch language to Arabic" }).click();
        await expect(page.locator("h1")).toHaveText("التقييم العقاري بالذكاء الاصطناعي");
      }
      await expect(page.locator("html")).toHaveAttribute("dir", dir);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.screenshot({ path: testInfo.outputPath(dir + ".png"), fullPage: true });
    }
    await area.fill("0");
    await page.locator("form button").click();
    await expect(page.locator("#area-error")).toContainText("أدخل");
    await page.getByRole("button", { name: "التبديل إلى اللغة الإنجليزية" }).click();
    for (const invalid of ["", "-1", "1.234"]) {
      await area.fill(invalid);
      await submit.click();
      await expect(page.locator("#area-error")).toContainText("Enter a positive area");
      await expect(page.getByText("Download Example")).toHaveCount(0);
    }
    await area.fill("100.5");
    await page.locator("#propertyType").selectOption("villa");
    await submit.click();
    await expect(page.getByText("1,537,650 – 1,638,150")).toBeVisible();
    await page.getByText("Compare Sample Properties").click();
    await expect(page.locator("#sample-comparison li")).toHaveCount(1);
    await expect(page.locator("#sample-comparison")).toContainText("Villa");
    const pending = page.waitForEvent("download");
    await page.getByText("Download Example").click();
    const file = await pending;
    const text = await readFile(await file.path(), "utf8");
    expect(text).toContain("DEMO");
    expect(text).toContain("1,537,650 – 1,638,150");
    await page.locator("#location").selectOption("corniche");
    await expect(page.getByText("Download Example")).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}
