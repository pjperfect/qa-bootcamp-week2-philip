import { expect, type Page, type Locator } from '@playwright/test';

export class SearchPage {
  readonly searchQuery: Locator;
  readonly searchCompleted: Locator;
  readonly productNames: Locator;

  constructor(readonly page: Page) {
    this.searchQuery = page.locator('[data-test="search-query"]');
    this.searchCompleted = page.locator('[data-test="search_completed"]');
    this.productNames = page.locator('[data-test="product-name"]');
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.productNames.first()).toHaveText(/\S/);
  }

  async searchFor(searchTerm: string) {
    await this.searchQuery.fill(searchTerm);
    await this.searchQuery.press('Enter');
  }
}