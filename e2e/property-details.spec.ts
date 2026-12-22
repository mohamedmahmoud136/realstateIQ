import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/user/.gemini/antigravity/brain/dae7af72-1a6b-45fc-9e09-ea63d2449501/scratch";

test.describe("EstateIQ Property Details Page", () => {
  test("navigates via View Details, handles not-found, switches tabs & EN/AR, and captures Desktop & Mobile screenshots", async ({
    page,
  }) => {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/properties", { waitUntil: "networkidle" });

    // Click the first View Details link on /properties
    await page.getByRole("link", { name: "View Details" }).first().click();
    await page.waitForURL("**/properties/assiut-corniche-nile-residence");

    await expect(
      page.getByRole("heading", {
        name: "Nile View Residence on Assiut Corniche",
      })
    ).toBeVisible();
    await expect(page.getByText("AI Valuation Preview")).toBeVisible();

    // Verify Desktop EN screenshot (at top scroll position)
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "property-details-desktop-en.png"),
      fullPage: true,
    });

    // Switch tabs
    await page.getByRole("tab", { name: "Specifications" }).click();
    await expect(page.getByText("assiut-corniche-nile-residence")).toBeVisible();

    // Switch to Arabic RTL
    await page
      .getByRole("button", { name: "Switch language to Arabic" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(
      page.getByRole("heading", {
        name: "شقة بإطلالة مباشرة على النيل — كورنيش أسيوط",
      })
    ).toBeVisible();

    // Mobile viewport (390x844) - English
    await page
      .getByRole("button", { name: "التبديل إلى اللغة الإنجليزية" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "property-details-mobile-en.png"),
      fullPage: true,
    });

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    // Assert zero console/page errors on the valid Property Details page
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);

    // Verify invalid ID renders 404 Not Found state
    const notFoundResponse = await page.goto(
      "/properties/non-existent-property-id"
    );
    expect(notFoundResponse?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Property Not Found" })
    ).toBeVisible();
  });
});
