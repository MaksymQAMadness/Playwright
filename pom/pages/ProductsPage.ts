import {Locator, Page, expect} from "@playwright/test";
import { urls } from "../../test-data/urls";
import BasePage from "../BasePage";

export default class ProductsPage extends BasePage {
    public readonly title: Locator = this.page.locator('//span[@data-test="title"]', {hasText: 'Products'});
    public readonly shoppingCart: Locator = this.page.locator('//a[@data-test="shopping-cart-link"]');
    public readonly productImage: Locator = this.page.locator('//img[contains(@data-test, "inventory-item")]');
    public readonly productAddToCart: Locator = this.page.locator('//button[contains(@data-test, "add-to-cart")]');
    public readonly productRemove: Locator = this.page.locator('//button[contains(@data-test, "remove-")]');

    async navigate () {
        await this.page.goto(urls.PRODUCTS_PAGE);
    }

    async clickOnAddToCartByIndex(index: number){
        await this.productAddToCart.nth(index).click();
    }

    async clickOnRemoveByIndex(index: number){
        await this.productRemove.nth(index).click();
    }

    async clickOnShoppingCartIcon(){
        await this.shoppingCart.click();
    }
}