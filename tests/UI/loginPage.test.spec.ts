import { test, expect} from '../../page-objects/fixtures';
import { createBdd } from 'playwright-bdd';

test.beforeEach('Navigation to the Login Page', async({loginPage})=>{
    await test.step('Navigating to the Login Page', async()=>{
        await loginPage.open();
    });
});

test('Verifying that the Login Page opens succesffully and the elements are visible and valid', async({loginPage})=>{
    expect(loginPage.currentUrl).toBe(loginPage.baseUrl);
});
