import {test, expect, describe, beforeEach} from '@playwright/test';
import LoginPage from '../../pages/loginPage'

describe('Login UI tests', () => {
    let loginPageInstance;
    beforeEach(async ({page}) => {
        loginPageInstance = new LoginPage(page);
        await loginPageInstance.navigate();
    })
    test('Login with valid credentials', async ({page}) => {
        await loginPageInstance.login('admin@admin.com', 'admin123');
        expect(loginPageInstance.contentBody).toContainText('SHOPPING CART');
    })

    test('Login with invalid credentials', async ({page}) => {
        await loginPageInstance.login('invalid@example.com', 'invalid123');
        expect(loginPageInstance.alertError).toHaveText("Bad credentials! Please try again! Make sure that you've registered.");
    })
})