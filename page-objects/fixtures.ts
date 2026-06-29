import { expect} from '@playwright/test';
import { LoginPage } from './poms/login.page';
import { createBdd, test as base } from 'playwright-bdd';

type pageObjects = {
    loginPage:LoginPage
};

export const test = base.extend<pageObjects>({

    loginPage: async({page}, use) => {
        await use(new LoginPage(page));
    }
});

export const { Given, When, Then } = createBdd(test);

export * from '@playwright/test';