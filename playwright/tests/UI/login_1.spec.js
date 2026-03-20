import { test, expect, describe, beforeEach } from "@playwright/test";
//import { beforeEach, describe } from "node:test";
 describe('Login UI tests', () => {
    let baseUrl;
    beforeEach(async ({page}) => {
        baseUrl = 'https://qa-practice.netlify.app';
    })
    test('Login with valid credentials', async ({page}) => {
        await page.goto(`${baseUrl}/auth_ecommerce.html`)
        await page.fill('#email', 'admin@admin.com')
        await page.fill('#password', 'admin123')
        await page.click('#submitLoginBtn')
        await expect(page.locator('#prooood')).toContainText('SHOPPING CART')
    })

    test('Login with invalid credentials', async ({page}) => {
        await page.goto(`${baseUrl}/auth_ecommerce.html`)
        await page.fill('#email', 'invalid@example.com')
        await page.fill('#password', 'invalid123')
        await page.click('#submitLoginBtn')
        await expect(page.getByRole('alert')).toHaveText("Bad credentials! Please try again! Make sure that you've registered.")
    })
 })