import { expect, type Locator, type Page } from '@playwright/test';

export default class CartPage {
    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly cartItem: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.cartItem = page.locator('[data-test="inventory-item"]');
    }

    async checkout() {
        await this.checkoutButton.click();
    }

    async removeAllItems() {
        const removeButtons = this.page.locator('button[data-test^="remove-"]');
        const count = await removeButtons.count();
        for (let i = 0; i < count; i++) {
            // Always click the first one as the list shrinks
            await removeButtons.first().click();
        }
    }

    async verifyCartIsEmpty() {
        await expect(this.cartItem).toHaveCount(0);
        await expect(this.page.locator('.shopping_cart_badge')).toBeHidden();
    }
}
