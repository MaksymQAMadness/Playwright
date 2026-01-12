import {Locator, Page} from "@playright/test";
import BasePage from "../BasePage";

export default class CheckoutPage extends BasePage {
    public readonly title: Locator = this.page.locator('//span[@data-test="title"]', {hasText: 'Checkout: Your Information'});
}