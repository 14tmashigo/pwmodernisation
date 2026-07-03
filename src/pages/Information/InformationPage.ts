import { Page, expect } from '@playwright/test';
import { imgLogo } from '@/locators/Login/LoginLocators';
import { addNewEmployeeBtn, costCentre, costCentreName, costCentreSaveBtn, criminalRecord, dob, driversLicenseCode, driversLicenseCodePopup, driversLicenseCodes, employeeTxtValidation, empNextStepBtn, empToVariableBtn, empVariable, empVariableTwo, engageEmployeeBtn, firstName, Gender, hobbies, homeLanguage, idNumer, informationModule, initials, insolvent, jobName, jobOkayBtn, maidenName, maritalStatus, nationality, natureOfPerson, nextEmpBtn, passportCountry, passportNumber, preferredName, race, religion, saveDriver, secondName, selectCostCentreTxt, southAfricanValidation, spanJobPosition, surname, taxNumber, title } from '@/locators/Information/InformationLocators';
import { HelperMethods } from '@/utils/HelperMethods';
import { empDetails } from '@/datasets/Information/InformationDatasets';
import { th } from '@faker-js/faker';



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
        try {
            await this.helperMethods.click(informationModule);
            //await expect(this.page.locator(employeeTxtValidation)).toBeVisible({ timeout: 3000 });
            await this.helperMethods.click(addNewEmployeeBtn);
            await this.helperMethods.click(engageEmployeeBtn);
            await this.page.waitForTimeout(5000);
            await this.helperMethods.fill(firstName, empDetails.firstName);
            await this.helperMethods.fill(surname, empDetails.surname);
            await this.helperMethods.fill(secondName, empDetails.secondName);
            // await this.helperMethods.selectByIndex(preferredName,2)
            await this.helperMethods.fill(maidenName, empDetails.maidenName);
            await this.helperMethods.selectByIndex(title, 1);
            await this.helperMethods.fill(initials, empDetails.initials);
            await this.helperMethods.selectByIndex(southAfricanValidation, 1);
            await this.helperMethods.fill(idNumer, empDetails.idNumber);
            await this.helperMethods.selectCustomOption(passportCountry, empDetails.passportCountry);
            await this.helperMethods.fill(passportNumber, empDetails.passportNumber);
            await this.helperMethods.fill(taxNumber, empDetails.taxNumber);
            await this.helperMethods.fill(dob, empDetails.dob.toString());
            await this.helperMethods.selectByIndex(natureOfPerson, 2);
            await this.helperMethods.selectByIndex(insolvent, 1);
            await this.helperMethods.selectByIndex(criminalRecord, 1);
            await this.helperMethods.selectByIndex(maritalStatus, 2);
            await this.helperMethods.selectByIndex(Gender, 1);
            await this.helperMethods.selectByIndex(race, 3);
            await this.helperMethods.selectByIndex(homeLanguage, 10);
            await this.helperMethods.fill(religion, empDetails.religion);
            await this.helperMethods.fill(hobbies, empDetails.hobbies);
            await this.helperMethods.click(driversLicenseCode);
            await this.helperMethods.click(driversLicenseCodes);
            await this.helperMethods.click(saveDriver);
            await this.helperMethods.uploadProfileImage("qlink.png");
            await this.helperMethods.click(nextEmpBtn);

            //employee onboarding
            await this.page.pause();
            await this.helperMethods.click(costCentre);
            await expect(this.page.locator(selectCostCentreTxt)).toBeVisible({ timeout: 3000 });
            await this.helperMethods.click(costCentreName);
            await this.helperMethods.click(costCentreSaveBtn);
            await this.helperMethods.click(spanJobPosition);
            await this.helperMethods.click(jobName);
            await this.helperMethods.click(jobOkayBtn);
            await this.helperMethods.click(empNextStepBtn);
            await this.helperMethods.click(empVariable);
            await this.helperMethods.click(empVariableTwo);
            await this.helperMethods.click(empToVariableBtn);
               this.helperMethods.click(empNextStepBtn);

        }
        catch (error) {
            throw new Error(`add new employee failed: ${(error as Error).message}`);
        }
    }


}