// src/utils/TestSetup.ts

import { Page } from '@playwright/test';
import {user } from '../datasets/Login/LoginDataset';
import {  HomePage, LoginPage, Pages } from '../pages/PageObjects';
import { activeloginTxt } from '@/locators/Login/LoginLocators';

export class TestSetup {
  public pages: Pages;

  constructor(private page: Page) {
    this.pages = {
      login: new LoginPage(page),
      home: new HomePage(page),
    };

    Object.freeze(this.pages); // Optional: prevents mutation
  }

  async loginAndNavigateToDashboard(): Promise<void> {
    const { home, login } = this.pages;

    console.log('🔐 Logging in and navigating to Dashboard...');
    await home.open();
    await login.login(user.username, user.password);
    await login.clickLogin();
    const continueBtn = this.page.getByRole('button', { name: 'Continue Current Login' });

    if (await continueBtn.isVisible()) {
      await continueBtn.click();
    }
    console.log('✅ Login complete, on Dashboard.');
  }

  async closeBrowserSession(): Promise<void> {
    console.log('🛑 Closing browser...');
    await this.page.close();
  }


}
