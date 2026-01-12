import { test, expect } from "@playwright/test";
import { standardUser, problemUser, performanceGlitchUser } from "../test-data/users";
import { LoginErrors } from "../test-data/errors";
import LoginPage from "../pom/pages/LoginPage";
import ProductsPage from "../pom/pages/ProductsPage";

let loginPage: LoginPage;
let productsPage: ProductsPage;

test.describe('Login tests with pom', () => {

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productsPage = new ProductsPage(page);

        await loginPage.navigate();
    })

    test('Successful login', async ({ page }) => {
        await loginPage.loginWithCredentials(standardUser.username,standardUser.password)
        await expect(productsPage.title).toBeVisible();
        await expect(productsPage.shoppingCart).toBeVisible();
    })

    test('Auth without login', async ({ page }) => {
        await loginPage.enterPassword(standardUser.password);
        await loginPage.clickLoginButton();
        await expect(loginPage.errorMessage).toHaveText(LoginErrors.EMPTY_USERNAME_MESSAGE);
    })

    test('Auth without password', async ({ page }) => {
        await loginPage.enterUsername(standardUser.username);
        await loginPage.clickLoginButton();
        await expect(loginPage.errorMessage).toHaveText(LoginErrors.EMPTY_PASSWORD_MESSAGE);
    })

    test('Auth with invalid creds', async ({ page }) => {
        await loginPage.loginWithCredentials('standard_user-test', 'secret_sauce-test');
        await expect(loginPage.errorMessage).toHaveText(LoginErrors.INVALID_CREDENTIALS_MESSAGE);
    })

    test('Successful login with problem user', async ({ page }) => {
        await loginPage.loginWithCredentials(problemUser.username, problemUser.password);
        await expect(productsPage.title).toBeVisible();
        await expect(productsPage.shoppingCart).toBeVisible();
    })

    test('Successful login with performance glitch user', async ({ page }) => {
        await loginPage.loginWithCredentials(performanceGlitchUser.username, performanceGlitchUser.password);
        await expect(productsPage.title).toBeVisible();
        await expect(productsPage.shoppingCart).toBeVisible();
    })

})

test.describe('Login tests without pom', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('')
    })

    test('Successful login', async ({ page }) => {
        await page.locator('//input[@id="user-name"]').fill("standard_user");
        await page.locator('//input[@id="password"]').fill("secret_sauce");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="title"]', { hasText: "Products" })).toBeVisible();
        await expect(page.locator('//a[@data-test="shopping-cart-link"]')).toBeVisible();
    })

    test('Auth without login', async ({ page }) => {
        await page.locator('//input[@id="password"]').fill("secret_sauce");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="error"]', { hasText: "Username is required" })).toBeVisible();
    })

    test('Auth without password', async ({ page }) => {
        await page.locator('//input[@id="user-name"]').fill("standard_user");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="error"]', { hasText: "Password is required" })).toBeVisible();
    })

    test('Auth with invalid creds', async ({ page }) => {
        await page.locator('//input[@id="user-name"]').fill("standard_user-test");
        await page.locator('//input[@id="password"]').fill("secret_sauce-test");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="error"]', { hasText: "Username and password do not match" })).toBeVisible();
    })

    test('Successful login with problem user', async ({ page }) => {
        await page.locator('//input[@id="user-name"]').fill("problem_user");
        await page.locator('//input[@id="password"]').fill("secret_sauce");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="title"]', { hasText: "Products" })).toBeVisible();
        await expect(page.locator('//a[@data-test="shopping-cart-link"]')).toBeVisible();
    })

    test('Successful login with performance glitch user', async ({ page }) => {
        await page.locator('//input[@id="user-name"]').fill("performance_glitch_user");
        await page.locator('//input[@id="password"]').fill("secret_sauce");
        await page.locator('//input[@id="login-button"]').click();
        await expect(page.locator('//*[@data-test="title"]', { hasText: "Products" })).toBeVisible();
        await expect(page.locator('//a[@data-test="shopping-cart-link"]')).toBeVisible();
    })

})
