import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../page-objects/fixtures'; 

const { Given, When, Then } = createBdd(test);

Given('I navigate to the Login Page', async ({ loginPage }) => {
  await loginPage.open();
});

Then('the current URL should match the base URL', async ({ loginPage }) => {
  expect(loginPage.currentUrl).toBe(loginPage.baseUrl);
});

Then('I should see the Username Input field', async ({ loginPage }) => {
  await expect(loginPage.usernameField).toBeVisible();
});

Then('I should see the Password Input field', async ({ loginPage }) => {
  await expect(loginPage.passwordField).toBeVisible();
});

Then('the login button should be visible', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
});

Then('the registration link should be available', async ({ loginPage }) => {
  await expect(loginPage.registrationLink).toBeVisible();
});


// Scenario 3 Assertion Steps
When('I click on the registration link', async ({ loginPage }) => {
    await loginPage.registrationLink.click();
});

Then('I should be redirected to the registration page url', async ({ loginPage }) => {
    const actualLink = await loginPage.currentUrl;
    // Safe partial match to deal with dynamic session IDs
    expect(actualLink).toContain('https://parabank.parasoft.com/parabank/register.htm');
});

Then('I should see the registration heading on the page', async ({ loginPage }) => {
    // This assumes registrationHeading is a locator defined in your LoginPage or RegistrationPage object
    await expect(loginPage.registrationHeading).toBeVisible();
});

