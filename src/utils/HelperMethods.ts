import { Page } from '@playwright/test';
import path from 'path';
import { faker } from '@faker-js/faker';

export class HelperMethods {
  constructor(private page: Page) {}

  // Upload Profile Image
  async uploadProfileImage(fileName: string) {
    const filePath = path.resolve(`test-data/images/${fileName}`);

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
  // Fake Tax Number Generator
    static generateTaxNumber(): string {
    return faker.number
      .int({ min: 1000000000, max: 9999999999 })
      .toString();
  }
  // Fake Passport Number Generator
  static generatePassportNumber(): string {
    return `A${faker.string.numeric(8)}`;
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