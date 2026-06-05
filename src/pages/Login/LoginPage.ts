import { Page } from 'playwright';

import { txtPassword ,txtUsername,loginBtn} from '../../locators/Login/LoginLocators';

/**
 * Represents the Login Page and provides methods to interact with it.
 */
export class LoginPage {
    private  readonly page: Page;
    
    /**
     * Initializes a new instance of the LoginPage class.
     * @param {Page} page - The Playwright Page instance.
     */
    constructor(page: Page) {
        this.page = page;
    }
  
    /**
     * Logs in the user by entering credentials and clicking the login button.
     * @param {string} username - The username for login.
     * @param {string} password - The password for login.
     * @returns {Promise<void>}
     */
    async login(username: string, password: string): Promise<void> {
        await this.page.fill(txtUsername, username);
        await this.page.fill(txtPassword, password);
    }

    async clickLogin(): Promise<void> {
        await this.page.click(loginBtn);
    }
}
