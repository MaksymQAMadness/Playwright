import { test, expect } from "@playwright/test";
import LoginPage from "../pom/pages/LoginPage";
import ProductsPage from "../pom/pages/ProductsPage";
import CartPage from "../pom/pages/CartPage";
import { standardUser } from "../test-data/users";

let loginPage: LoginPage;
let productsPage: ProductsPage;
let cartPage: CartPage;

test.describe('PLP tests', () => {
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);
        cartPage = new CartPage(page);

        await loginPage.navigate();
        await loginPage.loginWithCredentials(standardUser.username, standardUser.password);
    })

    test('Check that product image is shown', async ({ page }) => {
        await expect(productsPage.productImage.nth(0)).toBeVisible();
    })

    test('Check that user can add product to the cart', async ({ page }) => {
        await expect(productsPage.productAddToCart.nth(0)).toBeVisible();
        await productsPage.clickOnAddToCartByIndex(0);
        await expect(productsPage.productRemove.nth(0)).toBeVisible();
        await productsPage.clickOnRemoveByIndex(0);
        await expect(productsPage.productAddToCart.nth(0)).toBeVisible();
    })

    test('Check that user can open product cart', async ({ page }) => {
        await expect(productsPage.shoppingCart).toBeVisible();
        await productsPage.clickOnShoppingCartIcon();
        await expect(cartPage.continueShoppingButton).toBeVisible();
    })

    test('Check that user can remove product from the cart', async ({ page }) => {
        await expect(productsPage.productAddToCart.nth(0)).toBeVisible();
        await productsPage.clickOnAddToCartByIndex(0);
        await expect(productsPage.shoppingCart).toBeVisible();
        await productsPage.clickOnShoppingCartIcon();
        await expect(cartPage.productRemove.nth(0)).toBeVisible();
        await cartPage.clickOnRemoveByIndex(0);
        await expect(cartPage.productRemove.nth(0)).not.toBeVisible();
    })
})