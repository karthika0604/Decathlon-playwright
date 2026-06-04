import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/searchPage.js';
import { ProductPage } from '../pages/productPage.js';
import { CartPage } from '../pages/cartPage.js';
import data from '../test-data/searchKeywords.json' with { type: 'json' };

test.use({ storageState: 'auth/cart-state.json' });

test('TC002: Add trekking bag to cart and verify both items', async ({ page }) => {
  const searchPage = new SearchPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await page.goto('https://www.decathlon.in/');
  await searchPage.searchProduct(data.TC002.keyword);
  await searchPage.clickFirstProduct();
  await productPage.addToCart();

  await cartPage.openCart();
  await expect(page).toHaveURL(/cart/);
  await expect(page.locator('text=Your cart is empty')).toHaveCount(0);

  await page.screenshot({ path: 'screenshots/cart-total.png', fullPage: true });
});
