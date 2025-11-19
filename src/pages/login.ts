import { test, expect, type Locator, type Page} from '@playwright/test';


class LoginPage{
    readonly page: Page;
    readonly username_textbox: Locator;
    readonly password_textbox: Locator;
    readonly login_button: Locator;




    constructor(page: Page){
        this.page = page
        this.username_textbox = page.locator('data-test=username')
        this.password_textbox = page.locator('data-test=password')
        this.login_button = page.locator('data-test=login-button')
    }

    async goto(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async login(){
        await this.username_textbox.fill("standard_user")
        await this.password_textbox.fill("secret_sauce")
        await this.login_button.click()
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html')
    }

    async checkProfile() {
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html')
        const burgerButton = this.page.locator('bm-burger-button')
        await expect(burgerButton).toBeVisible()
        

    }

}

export default LoginPage;
