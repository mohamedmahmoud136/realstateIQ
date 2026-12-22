import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SCREENSHOT_DIR =
  "C:/Users/user/.gemini/antigravity/brain/dae7af72-1a6b-45fc-9e09-ea63d2449501/scratch";

test.describe("EstateIQ Contact Us Page", () => {
  test("navigates via Contact Us button, validates form, switches EN/AR, and captures Desktop & Mobile screenshots", async ({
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
    await page.goto("/", { waitUntil: "networkidle" });

    // Navigate via Navbar Contact Us button
    await page.getByRole("link", { name: "Contact Us" }).click();
    await page.waitForURL("**/contact");

    await expect(
      page.getByRole("heading", { name: "Contact Us" })
    ).toBeVisible();

    // Capture Desktop EN screenshot
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-desktop-en.png"),
      fullPage: true,
    });

    // Test form validation
    await page.getByRole("button", { name: "Submit Message" }).click();
    await expect(
      page.getByText("Please enter at least 2 characters for your full name.")
    ).toBeVisible();

    // Fill valid form and submit
    await page.getByLabel(/Full Name/i).fill("Omar Hassan");
    await page.getByLabel(/Email Address/i).fill("omar@example.com");
    await page
      .getByLabel(/Message/i)
      .fill("Interested in Assiut Corniche residential listings.");
    await page.getByRole("button", { name: "Submit Message" }).click();
    await expect(page.getByRole("status")).toContainText("DEMO ONLY");

    // Switch to Arabic RTL
    await page
      .getByRole("button", { name: "Switch language to Arabic" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(
      page.getByRole("heading", { name: "تواصل معنا" })
    ).toBeVisible();

    // Mobile viewport (390x844) - English
    await page
      .getByRole("button", { name: "التبديل إلى اللغة الإنجليزية" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));

    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, "contact-mobile-en.png"),
      fullPage: true,
    });

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
