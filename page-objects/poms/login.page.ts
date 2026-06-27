import { BasePage } from "./base";
import { Locator, Page } from "playwright/test";

export class LoginPage extends BasePage{

    readonly baseUrl:string = 'https://parabank.parasoft.com/parabank/index.htm';

    readonly usernameText: Locator;
    readonly usernameField: Locator;
    readonly passwordText: Locator;
    readonly passwordField: Locator;
    readonly loginButton:Locator;
    readonly registrationLink: Locator;
    
    constructor(readonly page:Page){
        super(page);
        //Locators
        this.usernameText = this.page.locator('#loginPanel').locator('form').locator('p').first();
        this.usernameField = this.page.locator('input[name="username"]');
        this.passwordText = this.page.locator('#loginPanel').locator('form').locator('p').nth(1);
        this.passwordField = this.page.locator('input[name="password"]');
        this.loginButton = this.page.locator('.login').nth(2).locator('input').first();
        this.registrationLink = this.page.getByRole('link',{ name:'Register'});
    }

    async open(){
        await super.open(this.baseUrl,{timeout:5000});
    }
}