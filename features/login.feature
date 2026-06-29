@regression
Feature: Login and Registration Page Tests

    Background: Navigation to the Login Page
        Given I navigate to the Login Page

    @loginPageTests
    Scenario: Verifying that the Login Page opens successfully and the elements are visible and valid
        Then the current URL should match the base URL
        And I verify that the username and password fields are visible and correct
        And I verify that the login Button is visible and correct
        And I verify that registration link is visible and correct

    @loginPageTests
    Scenario: Verifying that after clicking on the redirection link the user is being navigated to the registration page
        When I click on the registration link
        Then I should be redirected to the registration page url
        And I should see the registration heading "Signing up is easy!" on the page

    @registrationPageTests
    Scenario: Verifying all the registration fields and entry are valid and visible as expected
        When I click on the registration link
        Then I should see the registration form and table body
        And I verify all text labels and inputs are visible for:
            | Field Name | Label Text  |
            | First Name | First Name: |
            | Last Name  | Last Name:  |
            | Address    | Address:    |
            | City       | City:       |
            | State      | State:      |
            | Zip Code   | Zip Code:   |
            | Phone #    | Phone #:    |
            | SSN        | SSN:        |
            | Username   | Username:   |
            | Password   | Password:   |
            | Confirm    | Confirm:    |
        And the registration register button should display "Register"

    @registrationTests @positiveScenario @loginTests
    Scenario: User registration and Login test
        When I click on the registration link
        And I fill all the required details for registration
        And I click the registration button
        Then I confirm the registration is successful with a welcome message
        When I log out of the account
        And I log in using the registered credentials
        Then I confirm the user is logged in successfully and can see account details

    @negativeScenario
    Scenario Outline: Verifying login error states when inputs are missing
        When I attempt to log in with username "<username>" and password "<password>"
        Then I should see the error message "Please enter a username and password."

        Examples:
            | username  | password |
            |           | validPwd |
            | validUser |          |