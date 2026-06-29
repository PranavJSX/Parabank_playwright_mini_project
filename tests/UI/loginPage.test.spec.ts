import { test, expect} from '../../page-objects/fixtures';


test.describe('Login Page Tests', {tag:['@regression','@loginPageTests']},() => {
    test.beforeEach('Navigation to the Login Page', async({loginPage})=> {
        await test.step('Navigating to the Login Page', async()=> {
            await loginPage.open();
        });
    });

    test('Verifying that the Login Page opens succesfully and the elements are visible and valid', async({loginPage})=> {
        expect(loginPage.currentUrl).toBe(loginPage.baseUrl);

        await test.step('Verifying that the username and password fields are visible and correct', async() => {
            await expect(loginPage.usernameField).toBeVisible();
            await expect(loginPage.usernameText).toBeVisible();
            await expect(loginPage.usernameText).toHaveText('Username');
            await expect(loginPage.passwordField).toBeVisible();
            await expect(loginPage.usernameText).toBeVisible();
            await expect(loginPage.passwordText).toHaveText('Password');
        });

        await test.step('Verifying that the login Button is visible and correct', async() => {
            await expect(loginPage.loginButton).toBeVisible();
            await expect(loginPage.loginButton).toHaveText('Log In');
        });

        await test.step('Verifying that registration link is visible and correct', async() => {
            await expect(loginPage.registrationLink).toBeVisible();
            await expect(loginPage.registrationLink).toHaveText('Register');
        });
    });

    test('Verifying that after clicking on the redirection link the user is being navigated to the registration page', async({loginPage})=> {
        await test.step('Clicking on the registration link', async() => {
            await loginPage.registrationLink.click();
        });

        await test.step('Verifying if the user has been redirected to the registration page', async() => {
            expect(loginPage.currentUrl).toContain('https://parabank.parasoft.com/parabank/register.htm');
            await expect(loginPage.registrationHeading).toBeVisible();
            await expect(loginPage.registrationHeading).toHaveText('Signing up is easy!');
        });
    })

    test.describe('Registration Form visibility and validation tests', {tag:['@regression', '@registrationPageTests']},() => {
        test.beforeEach('Clicking on the registration link', async({loginPage}) => {
            await loginPage.registrationLink.click();
        });

        test('Verifying if the user has been redirected to the registration page', async({loginPage}) => {
            expect(loginPage.currentUrl).toContain('https://parabank.parasoft.com/parabank/register.htm');
            await expect(loginPage.registrationHeading).toBeVisible();
            await expect(loginPage.registrationHeading).toHaveText('Signing up is easy!');
        });

        test('Verifying all the registration fields and entry are valid and visible as expected', async({loginPage}) => {
            await expect(loginPage.registrationForm).toBeVisible();
            await expect(loginPage.registrationTableBody).toBeVisible();
            await expect(loginPage.registrationFirstNameEntry).toBeVisible();
            await expect(loginPage.registrationFirstNameEntry).toHaveText('First Name:');
            await expect(loginPage.registrationLastNameEntry).toBeVisible();
            await expect(loginPage.registrationLastNameEntry).toHaveText('Last Name:');
            await expect(loginPage.registrationAddressEntry).toBeVisible();
            await expect(loginPage.registrationAddressEntry).toHaveText('Address:	');
            await expect(loginPage.registrationCityEntry).toBeVisible();
            await expect(loginPage.registrationCityEntry).toHaveText('City:');
            await expect(loginPage.registrationStateEntry).toBeVisible();
            await expect(loginPage.registrationStateEntry).toHaveText('State:');
            await expect(loginPage.registrationZipCodeEntry).toBeVisible();
            await expect(loginPage.registrationZipCodeEntry).toHaveText('Zip Code:');
            await expect(loginPage.registrationPhoneEntry).toBeVisible();
            await expect(loginPage.registrationPhoneEntry).toHaveText('Phone #:');
            await expect(loginPage.registrationSsnEntry).toBeVisible();
            await expect(loginPage.registrationSsnEntry).toHaveText('SSN:');
            await expect(loginPage.registrationUsernameEntry).toBeVisible();
            await expect(loginPage.registrationUsernameEntry).toHaveText('Username:');
            await expect(loginPage.registrationPasswordEntry).toBeVisible();
            await expect(loginPage.registrationPasswordEntry).toHaveText('Password:');
            await expect(loginPage.registrationPasswordConfirmationEntry).toBeVisible();
            await expect(loginPage.registrationPasswordConfirmationEntry).toHaveText('Confirm:');
            await expect(loginPage.registrationRegisterButtonEntry).toBeVisible();
            await expect(loginPage.registrationRegisterButtonEntry).toHaveText('Register');
            await expect(loginPage.registrationFirstNameInput).toBeVisible();
            await expect(loginPage.registrationLastNameInput).toBeVisible();
            await expect(loginPage.registrationAddressInput).toBeVisible();
            await expect(loginPage.registrationCityInput).toBeVisible();
            await expect(loginPage.registrationStateInput).toBeVisible();
            await expect(loginPage.registrationZipcodeInput).toBeVisible();
            await expect(loginPage.registrationPhoneInput).toBeVisible();
            await expect(loginPage.registrationSsnInput).toBeVisible();
            await expect(loginPage.registrationUsernameInput).toBeVisible();
            await expect(loginPage.registrationPasswordInput).toBeVisible();
            await expect(loginPage.registrationConfirmPasswordInput).toBeVisible();
        });
    });

    test('User registration and Login test', {tag:['@regression','@registrationTests', '@positiveScenario','@loginTests']}, async({loginPage}) => {
        let username = loginPage.getUsername();

        await test.step('Naigating to the registration page', async() => {
            await loginPage.registrationLink.click();
        });

        await test.step('Filling all the required details', async() => {
            await loginPage.fillFields(loginPage.registrationFirstNameInput, loginPage.firstName);
            await loginPage.fillFields(loginPage.registrationLastNameInput, loginPage.lastName);
            await loginPage.fillFields(loginPage.registrationAddressInput, loginPage.address);
            await loginPage.fillFields(loginPage.registrationCityInput, loginPage.city);
            await loginPage.fillFields(loginPage.registrationStateInput, loginPage.state);
            await loginPage.fillFields(loginPage.registrationZipcodeInput, loginPage.zipCode);
            await loginPage.fillFields(loginPage.registrationPhoneInput, loginPage.phoneNumber);
            await loginPage.fillFields(loginPage.registrationSsnInput, loginPage.lastName);
            await loginPage.fillFields(loginPage.registrationUsernameInput, username);
            await loginPage.fillFields(loginPage.registrationPasswordInput, loginPage.password);
            await loginPage.fillFields(loginPage.registrationConfirmPasswordInput, loginPage.confirmPassword);
        });

        await test.step('Clicking the registration button and confirming the registration is successful', async() => {
            await loginPage.registrationRegisterButtonEntry.click();
            await expect(loginPage.SuccessMessageText).toBeVisible();
            await expect(loginPage.SuccessMessageHeading).toBeVisible();
            await expect(loginPage.SuccessMessageHeading).toHaveText(`Welcome ${username}`);

            await expect(loginPage.SuccessMessageText).toHaveText('Your account was created successfully. You are now logged in.');
        });

        await test.step('Logging out of the account', async() => {
            await loginPage.logOutButton.click();
        });
    

        await test.step('Log in Process test', async() => {
            await test.step('Logging in using the credentials', async() => {
                await loginPage.fillFields(loginPage.usernameField,username);
                await loginPage.fillFields(loginPage.passwordField,loginPage.password);
                await loginPage.loginButton.click();
            });

            await test.step('Confirming user is loggedn in', async() => {
                await expect(loginPage.loggedInDiv).toBeVisible();
                await expect(loginPage.accountTable).toBeVisible();
                await expect(loginPage.totalValue).toBeVisible();
                let value = await loginPage.totalValue.textContent();
                console.log(`Current Total Value: ${value}`);
            });
        });
    });

    test.describe('Login error tests', {tag:['@regression','@negativeScenario']}, async() => {

        test('Verifying error when user does not enter username', async({loginPage}) => {
            await loginPage.fillFields(loginPage.passwordField,loginPage.password);
            await loginPage.loginButton.click();

            await expect(loginPage.errorMessage).toBeVisible();
            await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
        });

        test('Verifying error when user does not enter password', async({loginPage}) => {
            await loginPage.fillFields(loginPage.usernameField,loginPage.username);
            await loginPage.loginButton.click();

            await expect(loginPage.errorMessage).toBeVisible();
            await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
        });
    });
})
