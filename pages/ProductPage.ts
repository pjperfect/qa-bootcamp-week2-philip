import { type Page, type Locator } from '@playwright/test';

export class ProductPage {
  readonly increaseButton: Locator;
  readonly decreaseButton: Locator;
  readonly quantity: Locator;
  readonly productName: Locator;
  readonly addToCartButton: Locator;

  constructor(readonly page: Page) {
    this.increaseButton = page.locator('[data-test="increase-quantity"]');
    this.decreaseButton = page.locator('[data-test="decrease-quantity"]');
    this.quantity = page.locator('[data-test="quantity"]');
    this.productName = page.locator('[data-test="product-name"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
  }

  async goto() {
    await this.page.goto('/');
    await this.page
      .locator('a[data-test^="product-"]')
      .filter({
        hasNot: this.page.locator('[data-test="out-of-stock"]'),
      })
      .first()
      .click();
  }

  async increaseQuantity() {
    await this.increaseButton.click();
  }

  async decreaseQuantity() {
    await this.decreaseButton.click();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
