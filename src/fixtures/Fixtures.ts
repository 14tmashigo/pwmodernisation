import { test as base, expect as baseExpect } from '@playwright/test';
import { TestSetup } from '../utils/Testsetup';
import { LoginPage} from '../pages/Login/LoginPage';
import { HomePage } from '@/pages/PageObjects';
import { InformationPage } from '@/pages/Information/InformationPage';

type Fixtures = {
  testSetup: TestSetup;
  loginPage: LoginPage;
  homePage: HomePage;
  informationPage: InformationPage;

};

export const test = base.extend<Fixtures>({
  // Handles login flow using TestSetup
  testSetup: async ({ page }, use) => {
    const setup = new TestSetup(page);
    await setup.loginAndNavigateToDashboard();
    await use(setup);
    await setup.closeBrowserSession();
  },

  // Direct PageObject fixtures
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  }
  ,
  informationPage: async ({ page }, use) => {
    await use(new InformationPage(page));
  }
  
});

export const expect = baseExpect;
