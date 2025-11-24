import { test, expect } from '../src/fixtures/auth';
import ProductPage from '../src/pages/product';
import CartPage from '../src/pages/cart';

test('add and remove items from cart', async ({ authedPage, page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);

    // 1. Login is handled by authedPage fixture

    // 2. Add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to the cart.
    await productPage.addBackpack();
    await productPage.addBikeLight();

    // 3. Go to the Cart page.
    await productPage.goToCart();

    // 4. Action: Remove ALL items from the cart.
    await cartPage.removeAllItems();

    // 5. Verification: Assert that the cart list is empty and the shopping cart badge is gone.
    await cartPage.verifyCartIsEmpty();
});
