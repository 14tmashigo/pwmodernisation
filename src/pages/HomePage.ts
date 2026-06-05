import type { Page } from 'playwright';
import * as config from '@env/config.json';
import { expect } from 'playwright/test';
import { loginBtn } from '../locators/Login/LoginLocators';

export class HomePage {
    [x: string]: any;
    readonly page: Page;
    readonly baseUrl: string;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.BASE_URL || config.baseUrl; 
    }

    async open() {
        await this.page.goto("https://peopleware-qa-app.azurewebsites.net/");
    }

    async goToLoginPage() {
        await this.page.click(this.baseUrl);
    }

    async clickLogin() {
        await this.page.click(loginBtn);
    }

   async userIsLoggedIn(): Promise<void> {
    await expect(this.page.locator("//img[@class='logo-people-ware']")).toBeVisible();
    }    

}
