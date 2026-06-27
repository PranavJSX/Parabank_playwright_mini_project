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
