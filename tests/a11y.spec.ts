import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Every page in the built sitemap, as a path: "/", "/profile/", ...
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

for (const path of paths) {
  test(path, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      // Disabled pager text: WCAG exempts inactive controls from contrast
      .exclude('.fn-pager__off')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}