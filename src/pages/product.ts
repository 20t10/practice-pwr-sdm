import { test, expect, type Locator, type Page } from '@playwright/test';

interface productInfo {
    name: string
    prince: string
}

export default class ProductPage {
    readonly page: Page
    readonly productTitle: Locator
    readonly productContainer: Locator
    readonly addToCartButton: Locator
    readonly priceLabel: Locator
    readonly shoppingCartIcon: Locator
    readonly ProductSort: Locator
    readonly cartBadge: Locator
    readonly removeButton: Locator

    constructor(page: Page) {
        this.page = page
        this.productTitle = page.locator('data-test=product_title')
        this.productContainer = page.locator('data-test=inventory-container')
        this.addToCartButton = page.locator('data-test=add-to-cart-sauce-labs-backpack')
        this.priceLabel = page.locator('data-test=inventory-item-price')
        this.shoppingCartIcon = page.locator('data-test=shopping-cart-link')
        this.ProductSort = page.locator('data-test=product-sort-container')
        this.cartBadge = page.locator('data-test=shopping-cart-badge')
        this.removeButton = page.locator('data-test=remove-sauce-labs-backpack')
    }

    async getProductList() {
        const itemLocators = this.page.locator('data-test="inventory-item')
        const items = await itemLocators.all()

        for (const item of items) {
            const nameLocator = item.locator('data-test=inventory-item-name')
            const priceLocator = item.locator('data-test=inventory-item-price')
            await expect(nameLocator).toBeVisible()
            await expect(priceLocator).toBeVisible()
            await expect(nameLocator.innerText()).not.toBeNull()
            await expect(priceLocator.innerText()).not.toBeNaN()
        }
    }

    async goto() {
        await this.page.goto('https://www.saucedemo.com/inventory.html')
    }

    async addFirstItemToCart() {
        await this.addToCartButton.first().click();
        await this.cartBadge.isVisible()
    }

    async removeFirstItemFromCart() {
        await this.addToCartButton.first().click();
        await this.cartBadge.isVisible()

        await this.removeButton.first().click();
        await this.cartBadge.isHidden()
    }

    async addBackpack() {
        await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    }

    async addBikeLight() {
        await this.page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    }

    async goToCart() {
        await this.shoppingCartIcon.click();
    }
}