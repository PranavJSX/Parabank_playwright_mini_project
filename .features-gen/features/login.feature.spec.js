// Generated from: features\login.feature
import { test } from "../../page-objects/fixtures.ts";

test.describe('Login and Registration Page Tests', () => {

  test.beforeEach('Background: Navigation to the Login Page', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I navigate to the Login Page', null, { loginPage }); 
  });
  
  test('Verifying that the Login Page opens successfully and the elements are visible and valid', { tag: ['@regression', '@loginPageTests'] }, async ({ Then, And, loginPage }) => { 
    await Then('the current URL should match the base URL', null, { loginPage }); 
    await And('I verify that the username and password fields are visible and correct', null, { loginPage }); 
    await And('I verify that the login Button is visible and correct', null, { loginPage }); 
    await And('I verify that registration link is visible and correct', null, { loginPage }); 
  });

  test('Verifying that after clicking on the redirection link the user is being navigated to the registration page', { tag: ['@regression', '@loginPageTests'] }, async ({ When, Then, And, loginPage }) => { 
    await When('I click on the registration link', null, { loginPage }); 
    await Then('I should be redirected to the registration page url', null, { loginPage }); 
    await And('I should see the registration heading "Signing up is easy!" on the page', null, { loginPage }); 
  });

  test('Verifying all the registration fields and entry are valid and visible as expected', { tag: ['@regression', '@registrationPageTests'] }, async ({ When, Then, And, loginPage }) => { 
    await When('I click on the registration link', null, { loginPage }); 
    await Then('I should see the registration form and table body', null, { loginPage }); 
    await And('I verify all text labels and inputs are visible for:', {"dataTable":{"rows":[{"cells":[{"value":"Field Name"},{"value":"Label Text"}]},{"cells":[{"value":"First Name"},{"value":"First Name:"}]},{"cells":[{"value":"Last Name"},{"value":"Last Name:"}]},{"cells":[{"value":"Address"},{"value":"Address:"}]},{"cells":[{"value":"City"},{"value":"City:"}]},{"cells":[{"value":"State"},{"value":"State:"}]},{"cells":[{"value":"Zip Code"},{"value":"Zip Code:"}]},{"cells":[{"value":"Phone #"},{"value":"Phone #:"}]},{"cells":[{"value":"SSN"},{"value":"SSN:"}]},{"cells":[{"value":"Username"},{"value":"Username:"}]},{"cells":[{"value":"Password"},{"value":"Password:"}]},{"cells":[{"value":"Confirm"},{"value":"Confirm:"}]}]}}, { loginPage }); 
    await And('the registration register button should display "Register"', null, { loginPage }); 
  });

  test('User registration and Login test', { tag: ['@regression', '@registrationTests', '@positiveScenario', '@loginTests'] }, async ({ When, Then, And, loginPage }) => { 
    await When('I click on the registration link', null, { loginPage }); 
    await And('I fill all the required details for registration', null, { loginPage }); 
    await And('I click the registration button', null, { loginPage }); 
    await Then('I confirm the registration is successful with a welcome message', null, { loginPage }); 
    await When('I log out of the account', null, { loginPage }); 
    await And('I log in using the registered credentials', null, { loginPage }); 
    await Then('I confirm the user is logged in successfully and can see account details', null, { loginPage }); 
  });

  test.describe('Verifying login error states when inputs are missing', () => {

    test('Example #1', { tag: ['@regression', '@negativeScenario'] }, async ({ When, Then, loginPage }) => { 
      await When('I attempt to log in with username "" and password "validPwd"', null, { loginPage }); 
      await Then('I should see the error message "Please enter a username and password."', null, { loginPage }); 
    });

    test('Example #2', { tag: ['@regression', '@negativeScenario'] }, async ({ When, Then, loginPage }) => { 
      await When('I attempt to log in with username "validUser" and password ""', null, { loginPage }); 
      await Then('I should see the error message "Please enter a username and password."', null, { loginPage }); 
    });

  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":8,"tags":["@regression","@loginPageTests"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then the current URL should match the base URL","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"And I verify that the username and password fields are visible and correct","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And I verify that the login Button is visible and correct","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And I verify that registration link is visible and correct","stepMatchArguments":[]}]},
  {"pwTestLine":17,"pickleLine":15,"tags":["@regression","@loginPageTests"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When I click on the registration link","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should be redirected to the registration page url","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"And I should see the registration heading \"Signing up is easy!\" on the page","stepMatchArguments":[{"group":{"start":38,"value":"\"Signing up is easy!\"","children":[{"start":39,"value":"Signing up is easy!","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":23,"pickleLine":21,"tags":["@regression","@registrationPageTests"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"When I click on the registration link","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":23,"keywordType":"Outcome","textWithKeyword":"Then I should see the registration form and table body","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":24,"keywordType":"Outcome","textWithKeyword":"And I verify all text labels and inputs are visible for:","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":37,"keywordType":"Outcome","textWithKeyword":"And the registration register button should display \"Register\"","stepMatchArguments":[{"group":{"start":48,"value":"\"Register\"","children":[{"start":49,"value":"Register","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":30,"pickleLine":40,"tags":["@regression","@registrationTests","@positiveScenario","@loginTests"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":41,"keywordType":"Action","textWithKeyword":"When I click on the registration link","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":42,"keywordType":"Action","textWithKeyword":"And I fill all the required details for registration","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":43,"keywordType":"Action","textWithKeyword":"And I click the registration button","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":44,"keywordType":"Outcome","textWithKeyword":"Then I confirm the registration is successful with a welcome message","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":45,"keywordType":"Action","textWithKeyword":"When I log out of the account","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":46,"keywordType":"Action","textWithKeyword":"And I log in using the registered credentials","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":47,"keywordType":"Outcome","textWithKeyword":"Then I confirm the user is logged in successfully and can see account details","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":56,"tags":["@regression","@negativeScenario"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When I attempt to log in with username \"\" and password \"validPwd\"","stepMatchArguments":[{"group":{"start":34,"value":"\"\"","children":[{"start":35,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":50,"value":"\"validPwd\"","children":[{"start":51,"value":"validPwd","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":44,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then I should see the error message \"Please enter a username and password.\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please enter a username and password.\"","children":[{"start":32,"value":"Please enter a username and password.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":47,"pickleLine":57,"tags":["@regression","@negativeScenario"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":48,"gherkinStepLine":51,"keywordType":"Action","textWithKeyword":"When I attempt to log in with username \"validUser\" and password \"\"","stepMatchArguments":[{"group":{"start":34,"value":"\"validUser\"","children":[{"start":35,"value":"validUser","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":59,"value":"\"\"","children":[{"start":60,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":49,"gherkinStepLine":52,"keywordType":"Outcome","textWithKeyword":"Then I should see the error message \"Please enter a username and password.\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Please enter a username and password.\"","children":[{"start":32,"value":"Please enter a username and password.","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end