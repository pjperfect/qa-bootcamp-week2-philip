import { test, expect } from '@playwright/test';

test('GET /products returns a non-empty list of products', async ({
  request,
}) => {
  const url = 'https://api.practicesoftwaretesting.com/products';

  const response = await request.get(url);

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.data).toBeInstanceOf(Array);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data[0]).toHaveProperty('name');
});
