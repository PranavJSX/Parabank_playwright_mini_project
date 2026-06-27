// Generated from: features\login.feature
import { test } from "../../page-objects/fixtures.ts";

test.describe('User Login', () => {

  test.beforeEach('Background: Login Page Tests', async ({ Given, loginPage }, testInfo) => { if (testInfo.error) return;
    await Given('I navigate to the Login Page', null, { loginPage }); 
  });
  
  test('Verifying that the Login page opens successfully and the elements are visible and valid', { tag: ['@regression', '@loginTests'] }, async ({ Then, loginPage }) => { 
    await Then('the current URL should match the base URL', null, { loginPage }); 
  });

  test('Verify that essential structural elements are present on the the login page', { tag: ['@regression', '@loginTests', '@smoke'] }, async ({ Then, And, loginPage }) => { 
    await Then('I should see the Username Input field', null, { loginPage }); 
    await And('I should see the Password Input field', null, { loginPage }); 
    await And('the login button should be visible', null, { loginPage }); 
    await And('the registration link should be available', null, { loginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":10,"pickleLine":7,"tags":["@regression","@loginTests"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then the current URL should match the base URL","stepMatchArguments":[]}]},
  {"pwTestLine":14,"pickleLine":11,"tags":["@regression","@loginTests","@smoke"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given I navigate to the Login Page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then I should see the Username Input field","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And I should see the Password Input field","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And the login button should be visible","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And the registration link should be available","stepMatchArguments":[]}]},
]; // bdd-data-end