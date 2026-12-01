import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

test('C1 Search by name (UI)', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.goto();
  await expect(searchPage.searchQuery).toBeVisible();

  await searchPage.searchFor('pliers');
  await expect(searchPage.searchCompleted).toBeVisible();

  await expect(searchPage.productNames.first()).toHaveText(/pliers/i);

  await expect(
    searchPage.productNames.filter({ hasNotText: /pliers/i })
  ).toHaveCount(0);
});
