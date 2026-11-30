import { expect, test, type Locator } from '@playwright/test';

// Turns the price labels on the page ("$14.15") into numbers.
async function readPrices(prices: Locator): Promise<number[]> {
  const texts = await prices.allTextContents();
  return texts.map((price) => Number(price.replace(/[$,]/g, '')));
}

test('sorts products by price from low to high', async ({ page }) => {
  await page.goto('/');

  const prices = page.locator('[data-test="product-price"]');
  await expect(prices.first()).toHaveText(/^\$\d+(?:,\d{3})*(?:\.\d{2})?$/);

  // Read the prices before sorting, so the test can prove the sort changed the list.
  const pricesBefore = await readPrices(prices);

  const sort = page.getByRole('combobox', { name: 'sort' });
  await sort.selectOption({ label: 'Price (Low - High)' });
  await expect(sort).toHaveValue('price,asc');

  // Wait until the page shows a full list that is different from before and in order.
  await expect
    .poll(async () => {
      const values = await readPrices(prices);
      const changed = JSON.stringify(values) !== JSON.stringify(pricesBefore);
      const inOrder = values.every((price, index) => index === 0 || values[index - 1] <= price);
      return values.length === pricesBefore.length && changed && inOrder;
    })
    .toBe(true);
});
