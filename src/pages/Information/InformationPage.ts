import { Page, expect } from '@playwright/test';
import { imgLogo } from '@/locators/Login/LoginLocators';
import { addNewEmployeeBtn, employeeTxtValidation, engageEmployeeBtn, informationModule } from '@/locators/Information/InformationLocators';
import { HelperMethods } from '@/utils/HelperMethods';



export class InformationPage {
    private page: Page;
    private helperMethods: HelperMethods;
    constructor(page: Page) {
        this.page = page;
        this.helperMethods = new HelperMethods(page);
    }

    async validateDashboardPage() {
        try {
            await this.validateUrl();
            await this.validateLogo();

        } catch (error) {
            throw new Error(`page validation failed: ${(error as Error).message}`);
        }
    }
    private async validateUrl() {
        try {

            await this.page.waitForTimeout(5000);
            await this.page.waitForLoadState('networkidle');
            await expect(this.page).toHaveURL('https://peopleware-qa-app.azurewebsites.net/Login/Home/Dashboard');
        } catch (err) {
            throw new Error('URL validation failed.');
        }
    }
    
    private async validateLogo() {
        try {
            const logo = this.page.locator(imgLogo);
            await expect(logo).toBeVisible({ timeout: 10000 });
        } catch (err) {
            throw new Error('Logo visibility validation failed.');
        }
    }
    async addNewEmployee() {
        try{
            await this.page.pause();
            await this.helperMethods.click(informationModule);
            await expect(this.page.locator(employeeTxtValidation)).toBeVisible({ timeout: 1000 });
            await this.page.waitForTimeout(2000);
            await this.helperMethods.click(addNewEmployeeBtn);
            await this.helperMethods.click(engageEmployeeBtn);
        }
        catch(error){
            throw new Error(`add new employee failed: ${(error as Error).message}`);
        }
    }


}