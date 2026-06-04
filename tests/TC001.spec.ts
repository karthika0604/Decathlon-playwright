import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchPage.js';
import { ProductPage } from '../pages/productPage.js';
import { CartPage } from '../pages/cartPage.js';
import data from '../test-data/searchKeywords.json' with { type: 'json' };

test('TC001: Add sport shoe to cart', async ({ page, context }) => {
  const searchPage = new SearchPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await page.goto('https://www.decathlon.in/');
  await searchPage.searchProduct(data.TC001.keyword);
  await searchPage.clickFirstProduct();
  await productPage.selectSize('7');
  await productPage.addToCart();

  await cartPage.openCart();
  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('text=Your cart is empty')).toHaveCount(0);

  await context.storageState({ path: 'auth/cart-state.json' });
});
