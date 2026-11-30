import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('adding 2 of a product shows 2 in the cart count and on the cart page', async ({
  page,
}) => {
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
  await productPage.goto();

  await expect(productPage.productName).not.toBeEmpty();
  const productName = (await productPage.productName.innerText()).trim();

  await productPage.increaseQuantity();
  await expect(productPage.quantity).toHaveValue('2');

  await productPage.addToCart();
  await expect(cartPage.cartCount).toHaveText('2');

  await cartPage.open();
  await expect(page).toHaveURL(/checkout/);
  await expect(cartPage.quantityFor(productName)).toHaveValue('2');
});
