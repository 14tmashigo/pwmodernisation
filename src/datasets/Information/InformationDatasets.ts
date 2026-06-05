import { InformationModel } from "@/models/Information/InformationModel";
import { faker } from '@faker-js/faker';

export const empDetails : InformationModel = {
    employeeNumber: 12345,
    firstName: faker.person.firstName(),
    surname: faker.person.lastName(),
    secondName: faker.person.firstName(),
    maidenName: faker.person.lastName(),
    initials: `${faker.person.firstName().charAt(0)}. ${faker.person.lastName().charAt(0)}.`,
    idNumber: faker.number.int({ min: 1000000000000, max: 9999999999999 }),
    passportNumber: `P${faker.string.alphanumeric(8)}`,
    taxNumber: faker.number.int({ min: 1000000000, max: 9999999999 }),
    religion: "Christian",
    hobbies: "Reading, Swimming"
}