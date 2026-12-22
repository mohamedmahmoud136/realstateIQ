import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/user/.gemini/antigravity/brain/dae7af72-1a6b-45fc-9e09-ea63d2449501/scratch";

test.describe("EstateIQ Home Page", () => {
  test("verifies slideshow images, language switching (LTR/RTL), search, and captures Desktop & Mobile screenshots", async ({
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
    await page.goto("/", { waitUntil: "networkidle" });

    // Verify both Hero images loaded properly from /public/images/
    const imageStates = await page.evaluate(() =>
      Array.from(document.querySelectorAll("img")).map((img) => ({
        src: img.getAttribute("src"),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
      }))
    );
    expect(imageStates.length).toBe(2);
    for (const img of imageStates) {
      expect(img.complete).toBe(true);
      expect(img.naturalWidth).toBeGreaterThan(0);
    }

    // Verify English LTR
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(
      page.getByRole("heading", {
        name: "Discover Your Property Value in Assiut",
      })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-en.png"),
      fullPage: true,
    });

    // Switch to Arabic RTL
    await page
      .getByRole("button", { name: "Switch language to Arabic" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(
      page.getByRole("heading", { name: "اكتشف قيمة عقارك في أسيوط" })
    ).toBeVisible();

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-desktop-ar.png"),
      fullPage: true,
    });

    // Test Quick Property Search interaction in Arabic
    await page.getByLabel("الموقع").selectOption("corniche");
    await page.getByRole("button", { name: "ابحث عن عقار" }).click();
    await expect(page.getByRole("status")).toContainText("تجريبي");

    // Mobile viewport (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-mobile-ar.png"),
      fullPage: true,
    });

    // Switch back to English for Mobile EN screenshot
    await page
      .getByRole("button", { name: "التبديل إلى اللغة الإنجليزية" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "home-mobile-en.png"),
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
