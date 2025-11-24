import { test, expect } from "@playwright/test";
import LoginPage from "../pom/pages/LoginPage";
import ProductsPage from "../pom/pages/ProductsPage";
import CartPage from "../pom/pages/CartPage";
import { standardUser } from "../test-data/users";
import CheckoutPage from "../pom/pages/CheckoutPage";

let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;
let checkoutPage: CheckoutPage;

test.describe('Checkout tests', () => {
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);
        checkoutPage = new CheckoutPage(page);

        await loginPage.navigate()
        await loginPage.loginWithCredentials(standardUser.username, standardUser.password);
    })
    test('Check that user can proceed to checkout after adding item to cart', async ({ page }) => {
        await expect(productsPage.productAddToCart.nth(0)).toBeVisible();
        await productsPage.clickOnAddToCartByIndex(0);
        await expect(productsPage.shoppingCart).toBeVisible();
        await productsPage.clickOnShoppingCartIcon();
        await expect(cartPage.checkoutButton).toBeVisible();
        await cartPage.clickOnCheckout();
        await expect(checkoutPage.title).toBeVisible();
    })
})