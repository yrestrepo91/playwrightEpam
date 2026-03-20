class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('#email');
        this.passwordInput = page.locator('#password');
        this.loginButton = page.locator('#submitLoginBtn');
        this.alertError = page.getByRole('alert');
        this.contentBody = page.locator('#prooood');
    }

    async navigate() {
        await this.page.goto('https://qa-practice.netlify.app/auth_ecommerce.html');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

module.exports = LoginPage;