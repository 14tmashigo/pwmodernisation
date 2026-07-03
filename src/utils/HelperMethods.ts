import { Locator, Page } from '@playwright/test';
import path from 'path';
import { faker } from '@faker-js/faker';

export class HelperMethods {
    constructor(private page: Page) { }

    // Upload Profile Image
    async uploadProfileImage(fileName: string) {
        const filePath = path.resolve(`src/datasets/images/${fileName}`);

        await this.page.locator('input[type="file"]').setInputFiles(filePath);
    }
    // Fake Id Generator
    static generateIdNumber(): string {
        const birthDate = faker.date.birthdate({
            min: 18,
            max: 65,
            mode: 'age',
        });

        const yy = birthDate.getFullYear().toString().slice(-2);
        const mm = String(birthDate.getMonth() + 1).padStart(2, '0');
        const dd = String(birthDate.getDate()).padStart(2, '0');

        const sequence = faker.number
            .int({ min: 0, max: 9999 })
            .toString()
            .padStart(4, '0');

        const citizenship = '0';
        const race = '8';

        const checksum = faker.number.int({ min: 0, max: 9 });

        return `${yy}${mm}${dd}${sequence}${citizenship}${race}${checksum}`;
    }
    // DOB extraction
    static extractDOBFromIdNumber(idNumber: string): string {
        const yy = parseInt(idNumber.substring(0, 2));
        const mm = parseInt(idNumber.substring(2, 4)) - 1;
        const dd = parseInt(idNumber.substring(4, 6));

        const currentYY = new Date().getFullYear() % 100;
        const century = yy > currentYY ? 1900 : 2000;
        const fullYear = century + yy;

        const date = new Date(fullYear, mm, dd);

        return date.toLocaleDateString('en-ZA', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    }
    // Fake Tax Number Generator
    static generateTaxNumber(): string {
          // Define the prefix. For an Income Tax number, it can start with 0, 1, 2, 3, or 9.
    // For a PAYE number, it must start with 7 [citation:1][citation:8][citation:11].
    const firstDigit = faker.helpers.arrayElement(['0', '1', '2', '3', '9']);
    
    // Generate the next 8 digits randomly
    const baseNumber = firstDigit + faker.string.numeric(8);
    
    // Calculate the check digit using the SARS Modulus 10 algorithm
    let sum = 0;
    // Process the first 9 digits (index 0 to 8)
    for (let i = 0; i < 9; i++) {
        let digit = parseInt(baseNumber[i], 10);
        // Position i+1 is odd (1, 3, 5, 7, 9), so multiply by 2
        if ((i + 1) % 2 !== 0) { 
            digit = digit * 2;
            if (digit > 9) {
                digit = digit - 9; // Equivalent to adding the digits together
            }
        }
        sum += digit;
    }
    
    let checkDigit: string;
    const lastDigitOfSum = sum % 10;
    if (lastDigitOfSum === 0) {
        checkDigit = '0';
    } else {
        checkDigit = (10 - lastDigitOfSum).toString();
    }

    return baseNumber + checkDigit;
    }
    // Fake Passport Number Generator
    static generatePassportNumber(): string {
        return `A${faker.string.numeric(8)}`;
    }
    // Select by index
    async selectByIndex(selector: string, index: number): Promise<void> {
        await this.page.locator(selector).selectOption({ index })
    }
    // Select by text
    async selectCustomOption(dropdown: string,optionText: string): Promise<void> {
        await this.page.selectOption(dropdown,optionText);
    }
    // Helper method to fill input fields
    async fill(selector: string, value: string) {
        await this.page.fill(selector, value);
    }
    // Helper method to click elements
    async click(selector: string) {
        await this.page.click(selector);
    }

}