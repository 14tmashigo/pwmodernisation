import { InformationModel } from "@/models/Information/InformationModel";
import { HelperMethods } from "@/utils/HelperMethods";
import { faker } from '@faker-js/faker';

const tax = HelperMethods.generateTaxNumber();
const pass = HelperMethods.generatePassportNumber();
const id = HelperMethods.generateIdNumber();
const dob = HelperMethods.extractDOBFromIdNumber(id);
export const empDetails : InformationModel = {
    employeeNumber: 12345,
    firstName: faker.person.firstName(),
    surname: faker.person.lastName(),
    secondName: faker.person.firstName(),
    maidenName: faker.person.lastName(),
    initials: `${faker.person.firstName().charAt(0)}. ${faker.person.lastName().charAt(0)}.`,
    idNumber: id,
    passportCountry: "South Africa",
    passportNumber: pass,
    taxNumber: tax,
    dob: dob,
    religion: "Christian",
    hobbies: "Reading, Swimming",
    nationality: "South Africa"
}