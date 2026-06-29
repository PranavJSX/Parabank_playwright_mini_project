import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../page-objects/fixtures'; 

const { Given, When, Then } = createBdd(test);

let registeredUsername: string;

// --- Background ---
Given('I navigate to the Login Page', async ({ loginPage }) => {
  await loginPage.open();
});

// --- Scenario: Verifying that the Login Page opens successfully and the elements are visible and valid ---
Then('the current URL should match the base URL', async ({ loginPage }) => {
  expect(loginPage.currentUrl).toBe(loginPage.baseUrl);
});

Then('I verify that the username and password fields are visible and correct', async ({ loginPage }) => {
  await expect(loginPage.usernameField).toBeVisible();
  await expect(loginPage.usernameText).toBeVisible();
  await expect(loginPage.usernameText).toHaveText('Username');
  await expect(loginPage.passwordField).toBeVisible();
  await expect(loginPage.usernameText).toBeVisible(); // Kept exactly from your spec file
  await expect(loginPage.passwordText).toHaveText('Password');
});

Then('I verify that the login Button is visible and correct', async ({ loginPage }) => {
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.loginButton).toHaveText('Log In');
});

Then('I verify that registration link is visible and correct', async ({ loginPage }) => {
  await expect(loginPage.registrationLink).toBeVisible();
  await expect(loginPage.registrationLink).toHaveText('Register');
});

// --- Scenario: Verifying redirection to the registration page ---
When('I click on the registration link', async ({ loginPage }) => {
  await loginPage.registrationLink.click();
});

Then('I should be redirected to the registration page url', async ({ loginPage }) => {
  expect(loginPage.currentUrl).toContain('https://parabank.parasoft.com/parabank/register.htm');
});

Then('I should see the registration heading {string} on the page', async ({ loginPage }, expectedHeading) => {
  await expect(loginPage.registrationHeading).toBeVisible();
  await expect(loginPage.registrationHeading).toHaveText(expectedHeading);
});

// --- Scenario: Verifying all the registration fields and entry are valid and visible as expected ---
Then('I should see the registration form and table body', async ({ loginPage }) => {
  await expect(loginPage.registrationForm).toBeVisible();
  await expect(loginPage.registrationTableBody).toBeVisible();
});

Then('I verify all text labels and inputs are visible for:', async ({ loginPage }, dataTable) => {
  // Mapping structural text assertions dynamically to match your spec logic
  const fieldMapping: Record<string, { label: any, input?: any }> = {
    'First Name': { label: loginPage.registrationFirstNameEntry, input: loginPage.registrationFirstNameInput },
    'Last Name':  { label: loginPage.registrationLastNameEntry, input: loginPage.registrationLastNameInput },
    'Address':    { label: loginPage.registrationAddressEntry, input: loginPage.registrationAddressInput },
    'City':       { label: loginPage.registrationCityEntry, input: loginPage.registrationCityInput },
    'State':      { label: loginPage.registrationStateEntry, input: loginPage.registrationStateInput },
    'Zip Code':   { label: loginPage.registrationZipCodeEntry, input: loginPage.registrationZipcodeInput },
    'Phone #':    { label: loginPage.registrationPhoneEntry, input: loginPage.registrationPhoneInput },
    'SSN':        { label: loginPage.registrationSsnEntry, input: loginPage.registrationSsnInput },
    'Username':   { label: loginPage.registrationUsernameEntry, input: loginPage.registrationUsernameInput },
    'Password':   { label: loginPage.registrationPasswordEntry, input: loginPage.registrationPasswordInput },
    'Confirm':    { label: loginPage.registrationPasswordConfirmationEntry, input: loginPage.registrationConfirmPasswordInput }
  };

  for (const row of dataTable.hashes()) {
    const field = fieldMapping[row['Field Name']];
    if (field) {
      await expect(field.label).toBeVisible();
      // Safe trim for instances where whitespace matches exactly or needs padding removal like "Address:   "
      if (row['Field Name'] === 'Address') {
        await expect(field.label).toHaveText('Address:   ');
      } else {
        await expect(field.label).toHaveText(row['Label Text']);
      }
      if (field.input) {
        await expect(field.input).toBeVisible();
      }
    }
  }
});

Then('the registration register button should display {string}', async ({ loginPage }, buttonText) => {
  await expect(loginPage.registrationRegisterButtonEntry).toBeVisible();
  await expect(loginPage.registrationRegisterButtonEntry).toHaveText(buttonText);
});

// --- Scenario: User registration and Login test ---
When('I fill all the required details for registration', async ({ loginPage }) => {
  registeredUsername = loginPage.getUsername(); // Storing dynamically to reuse for login steps

  await loginPage.fillFields(loginPage.registrationFirstNameInput, loginPage.firstName);
  await loginPage.fillFields(loginPage.registrationLastNameInput, loginPage.lastName);
  await loginPage.fillFields(loginPage.registrationAddressInput, loginPage.address);
  await loginPage.fillFields(loginPage.registrationCityInput, loginPage.city);
  await loginPage.fillFields(loginPage.registrationStateInput, loginPage.state);
  await loginPage.fillFields(loginPage.registrationZipcodeInput, loginPage.zipCode);
  await loginPage.fillFields(loginPage.registrationPhoneInput, loginPage.phoneNumber);
  await loginPage.fillFields(loginPage.registrationSsnInput, loginPage.lastName);
  await loginPage.fillFields(loginPage.registrationUsernameInput, registeredUsername);
  await loginPage.fillFields(loginPage.registrationPasswordInput, loginPage.password);
  await loginPage.fillFields(loginPage.registrationConfirmPasswordInput, loginPage.confirmPassword);
});

When('I click the registration button', async ({ loginPage }) => {
  await loginPage.registrationRegisterButtonEntry.click();
});

Then('I confirm the registration is successful with a welcome message', async ({ loginPage }) => {
  await expect(loginPage.SuccessMessageText).toBeVisible();
  await expect(loginPage.SuccessMessageHeading).toBeVisible();
  await expect(loginPage.SuccessMessageHeading).toHaveText(`Welcome ${registeredUsername}`);
  await expect(loginPage.SuccessMessageText).toHaveText('Your account was created successfully. You are now logged in.');
});

When('I log out of the account', async ({ loginPage }) => {
  await loginPage.logOutButton.click();
});

When('I log in using the registered credentials', async ({ loginPage }) => {
  await loginPage.fillFields(loginPage.usernameField, registeredUsername);
  await loginPage.fillFields(loginPage.passwordField, loginPage.password);
  await loginPage.loginButton.click();
});

Then('I confirm the user is logged in successfully and can see account details', async ({ loginPage }) => {
  await expect(loginPage.loggedInDiv).toBeVisible();
  await expect(loginPage.accountTable).toBeVisible();
  await expect(loginPage.totalValue).toBeVisible();
  const value = await loginPage.totalValue.textContent();
  console.log(`Current Total Value: ${value}`);
});

// --- Scenario Outline: Verifying login error states when inputs are missing ---
When('I attempt to log in with username {string} and password {string}', async ({ loginPage }, username, password) => {
  // If the parameter placeholder is empty in Examples, playwright-bdd passes an empty string ""
  await loginPage.fillFields(loginPage.usernameField, username);
  await loginPage.fillFields(loginPage.passwordField, password);
  await loginPage.loginButton.click();
});

Then('I should see the error message {string}', async ({ loginPage }, expectedError) => {
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toHaveText(expectedError);
});