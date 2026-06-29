import { BasePage } from "./base";
import { Locator, Page } from "playwright/test";
import dotenv from 'dotenv';
import path from "node:path";

dotenv.config({ path: path.resolve(__dirname, '../../.env') , override:true});

export class LoginPage extends BasePage{


    readonly baseUrl:string = 'https://parabank.parasoft.com/parabank/index.htm';
    readonly firstName:string = process.env.FIRST_NAME||'';
    readonly lastName:string = process.env.LAST_NAME||'';
    readonly address:string = process.env.ADDRESS||'';
    readonly city:string = process.env.CITY||'';
    readonly state:string = process.env.STATE||'';
    readonly zipCode:string = process.env.ZIPCODE||'';
    readonly phoneNumber:string = process.env.PHONE||'';
    readonly ssn:string = process.env.SSN||'';
    readonly username:string = process.env.USERNAME||'';
    readonly password:string = process.env.PASSWORD||'';
    readonly confirmPassword:string = process.env.CONFIRMPASSWORD||'';


    //Global locators
    readonly usernameText: Locator;
    readonly usernameField: Locator;
    readonly passwordText: Locator;
    readonly passwordField: Locator;
    readonly loginButton:Locator;
    readonly registrationLink: Locator;
    readonly rightPanel: Locator;
    readonly registrationHeading: Locator;
    readonly errorMessage: Locator;

    //Registration page locators
    readonly registrationForm: Locator;
    readonly registrationTableBody: Locator;
    readonly registrationFirstNameEntry: Locator;
    readonly registrationLastNameEntry: Locator;
    readonly registrationAddressEntry: Locator;
    readonly registrationCityEntry: Locator;
    readonly registrationStateEntry: Locator;
    readonly registrationZipCodeEntry: Locator;
    readonly registrationPhoneEntry: Locator;
    readonly registrationSsnEntry: Locator;
    readonly registrationUsernameEntry: Locator;
    readonly registrationPasswordEntry: Locator;
    readonly registrationPasswordConfirmationEntry: Locator;
    readonly registrationRegisterButtonEntry: Locator;
    readonly registrationFirstNameInput: Locator;
    readonly registrationLastNameInput: Locator;
    readonly registrationAddressInput: Locator;
    readonly registrationCityInput: Locator;
    readonly registrationStateInput: Locator;
    readonly registrationZipcodeInput: Locator;
    readonly registrationPhoneInput: Locator;
    readonly registrationSsnInput: Locator;
    readonly registrationUsernameInput: Locator;
    readonly registrationPasswordInput: Locator;
    readonly registrationConfirmPasswordInput: Locator;

    //Success Message page locators
    readonly SuccessMessageHeading: Locator;
    readonly SuccessMessageText: Locator;

    //Logged In Page Locators
    readonly loggedInDiv: Locator;
    readonly accountTable: Locator;
    readonly totalValue: Locator;
    readonly logOutButton: Locator;

    constructor(readonly page:Page){
        super(page);
        //Global Locators
        this.usernameText = this.page.locator('#loginPanel').locator('form').locator('p').first();
        this.usernameField = this.page.locator('input[name="username"]');
        this.passwordText = this.page.locator('#loginPanel').locator('form').locator('p').nth(1);
        this.passwordField = this.page.locator('input[name="password"]');
        this.loginButton = this.page.locator('.login').nth(2).locator('input').first();
        this.registrationLink = this.page.getByRole('link',{ name:'Register'});
        this.rightPanel = this.page.locator('#rightPanel');
        this.registrationHeading = this.rightPanel.locator('h1').first();
        this.errorMessage = this.rightPanel.locator('.error').first();

        //Registration locators intializers
        this.registrationForm = this.page.locator('#customerForm');
        this.registrationTableBody = this.registrationForm.locator('table').first().locator('tbody').first();
        this.registrationFirstNameEntry = this.registrationTableBody.locator('tr').first().locator('td').first();
        this.registrationLastNameEntry = this.registrationTableBody.locator('tr').nth(1).locator('td').first();
        this.registrationAddressEntry = this.registrationTableBody.locator('tr').nth(2).locator('td').first();
        this.registrationCityEntry = this.registrationTableBody.locator('tr').nth(3).locator('td').first();
        this.registrationStateEntry = this.registrationTableBody.locator('tr').nth(4).locator('td').first();
        this.registrationZipCodeEntry = this.registrationTableBody.locator('tr').nth(5).locator('td').first();
        this.registrationPhoneEntry = this.registrationTableBody.locator('tr').nth(6).locator('td').first();
        this.registrationSsnEntry = this.registrationTableBody.locator('tr').nth(7).locator('td').first();
        this.registrationUsernameEntry = this.registrationTableBody.locator('tr').nth(9).locator('td').first();
        this.registrationPasswordEntry = this.registrationTableBody.locator('tr').nth(10).locator('td').first();
        this.registrationPasswordConfirmationEntry = this.registrationTableBody.locator('tr').nth(11).locator('td').first();
        this.registrationRegisterButtonEntry = this.page.getByRole('button',{name:'REGISTER'});
        this.registrationFirstNameInput = this.page.locator('#customer\\.firstName');
        this.registrationLastNameInput = this.page.locator('#customer\\.lastName');
        this.registrationAddressInput = this.page.locator('#customer\\.address\\.street');
        this.registrationCityInput = this.page.locator('#customer\\.address\\.city');
        this.registrationStateInput = this.page.locator('#customer\\.address\\.state');
        this.registrationZipcodeInput = this.page.locator('#customer\\.address\\.zipCode');
        this.registrationPhoneInput = this.page.locator('#customer\\.phoneNumber');
        this.registrationSsnInput = this.page.locator('#customer\\.ssn');
        this.registrationUsernameInput = this.page.locator('#customer\\.username');
        this.registrationPasswordInput = this.page.locator('#customer\\.password');
        this.registrationConfirmPasswordInput = this.page.locator('#repeatedPassword');

        //Success Message intializers
        this.SuccessMessageHeading = this.rightPanel.locator('h1').first();
        this.SuccessMessageText = this.rightPanel.locator('p').first();

        //Logged In page Locator
        this.loggedInDiv = this.page.locator('#showOverview');
        this.accountTable = this.page.locator('#accountTable');
        this.totalValue = this.page.locator('#accountTable tbody tr').filter({ hasText: 'Total' }).locator('b').last();
        this.logOutButton = this.page.getByRole('link',{name:'Log Out'});
    }

    async open(){
        await super.open(this.baseUrl,{timeout:5000});
    }

    async fillFields(locator:Locator, value:string){
        await locator.fill(value);
    }

    getUsername(){
        return `qaUser${Date.now()}`;
    }
}