import { test as base } from '@playwright/test';
import LoginPage from '../pages/login';


type AuthFixtures = {
  authedPage: LoginPage; 
};


export const test = base.extend<AuthFixtures>({
  

  authedPage: async ({ page }, use) => {
    
    
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(); 


    await use(loginPage); 
  },
});

export { expect } from '@playwright/test';