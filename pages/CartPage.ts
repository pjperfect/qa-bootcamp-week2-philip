import { type Page, type Locator } from '@playwright/test';

export class CartPage {
  readonly cartLink: Locator;
  readonly cartCount: Locator;

  constructor(readonly page: Page) {
    // The cart link and its count sit in the top navigation on every page.
    this.cartLink = page.locator('[data-test="nav-cart"]');
    this.cartCount = page.locator('[data-test="cart-quantity"]');
  }

  async open() {
    await this.cartLink.click();
  }

  row(productName: string): Locator {
    return this.page.getByRole('row').filter({ hasText: productName });
  }

  quantityFor(productName: string): Locator {
    return this.row(productName).locator('[data-test="product-quantity"]');
  }
}
