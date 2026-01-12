import {Locator, Page} from "@playright/test";
import BasePage from "../BasePage";

export default class CartPage extends BasePage {

    public readonly continueShoppingButton : Locator = this.page.locator('//button[@data-test="continue-shopping"]');
    public readonly checkoutButton : Locator = this.page.locator('//button[@data-test="checkout"]');
    public readonly productRemove: Locator = this.page.locator('//button[contains(@data-test, "remove")]');


    
    async clickOnRemoveByIndex(index: number){
        await this.productRemove.nth(index).click();
    }

    async clickOnCheckout(){
        await this.checkoutButton.click();
    }

}