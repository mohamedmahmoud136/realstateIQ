import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/user/.gemini/antigravity/brain/dae7af72-1a6b-45fc-9e09-ea63d2449501/scratch";

test.describe("EstateIQ Properties Page", () => {
  test("verifies solid navbar, featured row, filters, RTL/LTR, responsiveness, and captures Desktop & Mobile screenshots", async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    // Desktop viewport (1440x900)
    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto("/properties", {
      waitUntil: "networkidle",
    });
    expect(response?.status()).toBe(200);

    // Verify solid Forest Green navbar background (#263B35 => rgb(38, 59, 53))
    const headerBg = await page
      .locator("header")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(headerBg).toBe("rgb(38, 59, 53)");

    await expect(
      page.getByRole("heading", { name: "Properties in Assiut" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Featured Properties" })
    ).toBeVisible();

    // Capture Desktop EN full-page screenshot
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "properties-desktop-en.png"),
      fullPage: true,
    });

    // Test filtering & sorting
    await page.getByLabel("Purpose").selectOption("rent");
    await expect(page.getByText("Showing 2 sample properties")).toBeVisible();
    await page.getByRole("button", { name: "Reset Filters" }).click();
    await expect(page.getByText("Showing 9 sample properties")).toBeVisible();

    // Switch to Arabic RTL
    await page
      .getByRole("button", { name: "Switch language to Arabic" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(
      page.getByRole("heading", { name: "العقارات في أسيوط" })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "properties-desktop-ar.png"),
      fullPage: true,
    });

    // Mobile viewport (390x844) - Arabic
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "properties-mobile-ar.png"),
      fullPage: true,
    });

    // Switch back to English for Mobile EN screenshot
    await page
      .getByRole("button", { name: "التبديل إلى اللغة الإنجليزية" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "properties-mobile-en.png"),
      fullPage: true,
    });

    // Verify no horizontal overflow on Mobile
    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
