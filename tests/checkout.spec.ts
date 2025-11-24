import { test } from '../src/fixtures/auth';
import ProductPage from '../src/pages/product';
import CartPage from '../src/pages/cart';
import CheckoutPage from '../src/pages/checkout';

test('checkout flow', async ({ authedPage, page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Add Backpack to cart
    await productPage.addFirstItemToCart();

    // Go to cart
    await productPage.goToCart();

    // Proceed to checkout
    await cartPage.checkout();

    // Fill details
    await checkoutPage.fillDetails('John', 'Doe', '12345');

    // Finish checkout
    await checkoutPage.finish();

    // Verify success
    await checkoutPage.verifySuccess();
});
