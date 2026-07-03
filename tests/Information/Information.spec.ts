import { test } from '../../src/fixtures/Fixtures';
test.describe('Information Tests', () => {
    test.beforeEach(async ({ testSetup }) => {
    });
    //positive Test
    test('Verify user can add new employee', async ({ informationPage}) => {
       await informationPage.validateDashboardPage();
       await informationPage.addNewEmployee();
    });

    //  test('Verify user can edit existing employee', async ({ informationPage}) => {
    //    await informationPage.validateDashboardPage();
    //    await informationPage.editNewEmployee();
    // });

});