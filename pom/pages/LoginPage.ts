import { Locator, Page } from "@playwright/test";
import BasePage from "../BasePage";
import { urls } from "../../test-data/urls";

export default class LoginPage extends BasePage{

    private readonly userNameField: Locator = this.page.locator('//input[@id="user-name"]');
    private readonly passwordField: Locator = this.page.locator('//input[@id="password"]');
    private readonly loginButton: Locator = this.page.locator('//input[@id="login-button"]');
    public readonly errorMessage: Locator = this.page.locator('//*[@data-test="error"]')
    

    async navigate(){
        await this.page.goto(urls.LOGIN_PAGE)
    }

    async enterUsername(username: string) {
        await this.userNameField.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }    

    async loginWithCredentials(username: string, password:string){
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}