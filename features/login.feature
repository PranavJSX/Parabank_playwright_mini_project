@regression @loginTests
Feature: User Login

    Background: Login Page Tests
        Given I navigate to the Login Page

    Scenario: Verifying that the Login page opens successfully and the elements are visible and valid
        Then the current URL should match the base URL

    @smoke
    Scenario: Verify that essential structural elements are present on the the login page
        Then I should see the Username Input field
        And I should see the Password Input field
        And the login button should be visible
        And the registration link should be available

    @regression @loginTests
    Scenario: Verify that clicking on the registration link redirects us to the registration page
        When I click on the registration link
        Then I should be redirected to the registration page url
        And I should see the registration heading on the page