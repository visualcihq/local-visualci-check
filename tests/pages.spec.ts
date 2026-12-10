import { test } from "@playwright/test";

// Each test draws a small page and saves its screenshot under screenshots/, which visualci.yml compares with
// references/.
const pages: Record<string, string> = {
  home: `<main style="font: 24px sans-serif; padding: 40px; background: #f4f6fb">
    <h1 style="color: #1d4ed8">Local VisualCI</h1><p>Screenshots compared in CI, with no service.</p></main>`,
  card: `<div style="margin: 40px; padding: 24px; width: 300px; border-radius: 12px; background: #fff;
    box-shadow: 0 2px 8px #0003; font: 18px sans-serif">
    <b>Plan</b><p>3 snapshots, 1 suite</p><button style="padding: 8px 16px">Upgrade</button></div>`,
};

for (const [name, html] of Object.entries(pages)) {
  test(name, async ({ page }) => {
    await page.setContent(html);
    await page.screenshot({ path: `screenshots/${name}.png` });
  });
}
