/*
========================================================================================
Central Page Object Repository - PageObjects.ts
========================================================================================

Purpose:
---------
This file serves as a centralized place to manage all your Page Objects in the project.
Following the Page Object Model (POM) design pattern, it promotes:
- Better maintainability
- Cleaner and more organized test code
- Easy reuse of locators and page methods across multiple test files

Benefits:
----------
✅ Single point of truth for all your pages  
✅ Easy to scale as the application grows  
✅ Consistent structure for onboarding new team members

Folder Structure:
-------------------
src/
 └── pages/
      └── ui/
           └── PageObjects.ts
           └── LoginPage.ts
           └── HomePage.ts
           └── DashboardPage.ts
           └── (MorePageObjects).ts

How to Use:
------------
1. Create individual page object files for each page (e.g., LoginPage.ts, HomePage.ts, etc.).
2. Import those page objects into this central repository.
3. Export them as part of the Pages type for type safety and cleaner access.
4. Access them in your tests like this:
   ```ts
   const pages: Pages = {
       login: new LoginPage(page),
       home: new HomePage(page),
       dashboard: new DashboardPage(page),
   };

   await pages.login.performLogin();
/*
========================================================================================
Central Page Object Repository - PageObjects.ts
========================================================================================

Purpose:
---------
This file serves as a centralized place to manage all your Page Objects in the project.
Following the Page Object Model (POM) design pattern, it promotes:
- Better maintainability
- Cleaner and more organized test code
- Easy reuse of locators and page methods across multiple test files

Benefits:
----------
✅ Single point of truth for all your pages  
✅ Easy to scale as the application grows  
✅ Consistent structure for onboarding new team members

Folder Structure:
-------------------
src/
 └── pages/
      └── ui/
           └── PageObjects.ts
           └── LoginPage.ts
           └── HomePage.ts
           └── DashboardPage.ts
           └── (MorePageObjects).ts

How to Use:
------------
1. Create individual page object files for each page (e.g., LoginPage.ts, HomePage.ts, etc.).
2. Import those page objects into this central repository.
3. Export them as part of the Pages type for type safety and cleaner access.
4. Access them in your tests like this:
   ```ts
   const pages: Pages = {
       login: new LoginPage(page),
       home: new HomePage(page),
       dashboard: new DashboardPage(page),
   };

   await pages.login.performLogin();
*/

// Step 1 - Import all your Page Objects
import { LoginPage } from '../pages/Login/LoginPage';
import { HomePage } from './HomePage';
// Step 2 - Centralized export
export { LoginPage, HomePage };

// Step 3 - Type for all your Page Objects
export type Pages = {
    login: LoginPage;
    home: HomePage;
    
    // Add more here when needed
};


