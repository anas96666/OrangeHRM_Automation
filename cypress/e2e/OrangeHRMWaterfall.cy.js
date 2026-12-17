
before((''), () => {
cy.clearCookies();
cy.clearLocalStorage();
});


it('OrangeHRM', function() {

    // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); // This command is used for visiting the URL of the OrangeHRM website


    // // ******** This below command is for login *********
    
    // cy.get('[name="username"]').type('admin',{delay:200});          // this command is used for typing the username in the username field, delay is used for typing the username slowly
    // cy.get('[name="password"]').type('admin123',{delay:200});       // this command is used for typing the password in the password field, delay is used for typing the username slowly
    // cy.get('.oxd-button').click();                                  // this command is used for clicking the login button

    cy.login() // This command is used for calling the login command from the commands.js file to login to the OrangeHRM website

    // ********* This below command is for adding new user *********

    // cy.get(':nth-child(2) > .oxd-main-menu-item').click();                                                                   // this command is used for clicking the PIM option from the left side menu
    // cy.get('.orangehrm-header-container > .oxd-button').click();                                                             // this command is used for clicking the Add button to add a new user
    // cy.get('[name="firstName"]').type('Anas');                                                                               // this command is used for typing the first name in the first name field
    // cy.get('[name="middleName"]').type('Fahad');                                                                             // this command is used for typing the middle name in the middle name field
    // cy.get('[name="lastName"]').type('Alharbi');                                                                             // this command is used for typing the last name in the last name field
    // cy.get('.oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input').clear().type('2236258');                        // this command is used for typing the employee ID in the employee ID field
    // cy.get('.oxd-switch-input').click();                                                                                     // this command is used for clicking the toggle button to enable the login details
    // cy.get(':nth-child(4) > .oxd-grid-2 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anasfahad'); // this command is used for typing the username in the username field
    // cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                          // this command is used for typing the password in the password field
    // cy.get('.oxd-grid-2 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                  // this command is used for typing the confirm password in the confirm password field
    // cy.get('.oxd-button--secondary').click();                                                                                // this command is used for clicking the save button to save the new user details


    // ********* This below command is for adding new user with Admin role *********

    // cy.get(':nth-child(1) > .oxd-main-menu-item').click();                                                                                             // this command is used for clicking the Admin option from the left side menu
//     cy.get('.orangehrm-header-container > .oxd-button').click();                                                                                       // this command is used for clicking the Add button to add a new user
//     cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click(); // this command is used for clicking the User Role dropdown (Note: After clikking the dropdown, You must pin the dropdown click on history to can copy option locator)
//     cy.get('.oxd-select-dropdown > :nth-child(2)').click();                                                                                            // this command is used for selecting the Admin option from the User Role dropdown
//     cy.get('.oxd-autocomplete-text-input > input').type('An');                                                                                         // this command is used for typing the employee name in the employee name field
//     cy.wait(2000);                                                                                                                                     // this command is used for waiting for 2 seconds to allow the dropdown to load the employee name
//     cy.get('.oxd-autocomplete-dropdown > :nth-child(1)').click();                                                                                      // this command is used for selecting the employee name from the dropdown
//     cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();                                       // this command is used for clicking the Status dropdown (Note: After clikking the dropdown, You must pin the dropdown click on history to can copy option locator) 
//     cy.get('.oxd-select-dropdown > :nth-child(2)').click();                                                                                            // this command is used for selecting the Enabled option from the Status dropdown   
//     cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anasfahad1');                                                        // this command is used for typing the username in the username field
//     cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                                                    // this command is used for typing the password in the password field
//     cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                                                          // this command is used for typing the confirm password in the confirm password field
//     cy.get('.oxd-button--secondary').click();             
//     cy.wait(3000);                                                                                             // this command is used for clicking the save button to save the new user details


    // ********* This below command is for deleting employee using search *********

    // cy.get(':nth-child(2) > .oxd-input').type('anasfahad1')                     // this command is used for typing the username in the search field
    // cy.get('.oxd-form-actions > .oxd-button--secondary').click();               // this command is used for clicking the search button to search for the employee
    // cy.wait(2000);                                                              // this command is used for waiting for 2 seconds to allow the search results to load
    // cy.get('.oxd-table-cell-actions > :nth-child(1)').click();                  // this command is used for clicking the delete button to delete the employee
    // cy.get('.oxd-button--label-danger').click();                                // this command is used for clicking the confirm delete button to confirm the deletion of the employee

    // ********* This below command is for deleting employee using assertion *********
    // assertion
//     cy.get('.oxd-table-body').should('contain', 'anasfahad1').then(() => cy.log('Job title verified')); // This command is used for asserting that the job title exists in the table body and logging a message to the console
//     cy.wait(4000);
//     // First find the exact row containing your job title and scrollview
//      cy.contains('.oxd-table-row', 'anasfahad1')
//      .scrollIntoView({ duration: 300 })
//      .should('exist')
//      .within(() => {
//      // checkbox click
//      cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon')
//      .click({ force: true });
//      // click trash
//      cy.get(':nth-child(1) > .oxd-icon')
//      .should('be.visible')
//              .click({ force: true, multiple: true });
//      });
//      cy.wait(1000);
//      cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click(); // confirm delete
    


     // ********* This below command is for adding new job title *********
    //  cy.get('.oxd-topbar-body-nav > ul > :nth-child(2)').click();                                                               // this command is used for clicking the Admin option from the top menu
    //  cy.get('.oxd-dropdown-menu > :nth-child(1)').click();                                                                      // this command is used for clicking the Job option from the dropdown menu
    //  cy.get('.oxd-button').click();                                                                                             // this command is used for clicking the Add button to add a new job title
    //  cy.get(':nth-child(2) > .oxd-input').type('QA Engineer12');                                                                // this command is used for typing the job title in the job title field
    //  cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('Is responsible for testing ...');         // this command is used for typing the job description in the job description field
    //  cy.get('input[type="file"]').selectFile('cypress/fixtures/image.png',{force: true});                                       // this command is used for selecting the job specification file from the local machine
    //  cy.wait(3000);
    //  cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('The QA Engineer will work closely ...');  // this command is used for typing the note in the note field
    //  cy.get('.oxd-button--secondary').click();                                                                                  // this command is used for clicking the save button to save the new job title details
    //  cy.wait(4000);

     // ********* This below command is for deleting job title using assertion *********
         //assertion
    // cy.get('.oxd-table-body').should('contain', 'QA Engineer12').then(() => cy.log('Job title verified')); // This command is used for asserting that the job title exists in the table body and logging a message to the console
    // cy.wait(4000);
    // // First find the exact row containing your job title and scrollview
    //  cy.contains('.oxd-table-row', 'QA Engineer12').scrollIntoView({ duration: 300 }).should('exist').within(() => {
    //     // checkbox click
    //     cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon').click({ force: true });
    //     // click trash
    //     cy.get(':nth-child(1) > .oxd-icon').should('be.visible').click({ force: true, multiple: true });
    //  });
    //  cy.wait(1000);
    //  cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click(); // confirm delete



    // ********* This below command is for editing user information *********

    cy.get(':nth-child(6) > .oxd-main-menu-item').click(); // this command is used for clicking the My info option from the left side menu
    cy.get('.employee-image').click(); // this command is used for clicking the profile picture to upload a new profile picture
    cy.get('input[type="file"]').selectFile('cypress/fixtures/image.png',{force: true}); // this command is used for selecting the new profile picture from the local machine
    cy.get('.oxd-button').click(); // this command is used for clicking the save button to save the new profile picture
    cy.wait(4000);
    cy.get(':nth-child(1) > .orangehrm-tabs-item').click(); // this command is used for clicking the Personal Details tab to edit the personal details
    cy.wait(2000);

    // Clear all input fields and dropdowns before entering new data
    cy.get('input.oxd-input:visible').each(($el) => {
        cy.wrap($el)
          .click({ force: true })
          .type('{selectall}{backspace}{esc}', { force: true });
      });
      
    // Clear all dropdowns by selecting the default option
    cy.get('.oxd-select-text').each(($dropdown) => {
        cy.wrap($dropdown).click();
        cy.contains('.oxd-select-option', '-- Select --').click();
    });

    cy.get('[name="firstName"]').type('Anas',{delay:100});                                                                                                                              // this command is used for typing the first name in the first name field
    cy.get('[name="middleName"]').type('Fahad',{delay:100});                                                                                                                            // this command is used for typing the middle name in the middle name field
    cy.get('[name="lastName"]').type('Alharbi',{delay:100});                                                                                                                            // this command is used for typing the last name in the last name field
    cy.get(':nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('10',{delay:100});                                                                     // this command is used for typing the employee ID in the employee ID field
    cy.get(':nth-child(3) > :nth-child(1) > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('2022',{delay:100})                                                    // this command is used for typing the license expiry date in the license expiry date field
    cy.get(':nth-child(2) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input').type('13',{delay:100})                                                                      // this command is used for typing the SSN number in the SSN number field
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input').type('2022-12-31',{delay:100})                                        // this command is used for typing the SIN number in the SIN number field
    cy.get(':nth-child(3) > :nth-child(2) > :nth-child(2) > .oxd-input-group > .oxd-input-group__label-wrapper > .oxd-label').click();                                                  // this command is used for removing class from the date picker to allow typing the date in the date field
    cy.get(':nth-child(5) > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();                                        // this command is used for clicking the nationality dropdown
    cy.get('.oxd-select-dropdown > :nth-child(3)').click();                                                                                                                             // this command is used for selecting the nationality from the nationality dropdown
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();                                                                        // this command is used for clicking the marital status dropdown
    cy.get('.oxd-select-dropdown > :nth-child(2)').click();                                                                                                                             // this command is used for selecting the marital status from the marital status dropdown
    cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-date-wrapper > .oxd-date-input > .oxd-input').type('1990-06-24',{delay:100})                                        // this command is used for typing the date of birth in the date of birth field
    cy.get(':nth-child(3) > :nth-child(2) > :nth-child(2) > .oxd-input-group > .oxd-input-group__label-wrapper > .oxd-label').click();                                                  // this command is used for removing class from the date picker to allow typing the date in the date field
    cy.get(':nth-child(1) > .oxd-form > .oxd-form-actions > .oxd-button').click();                                                                                                      // this command is used for clicking the save button to save the edited personal details
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();  // this command is used for clicking the blood type dropdown
    cy.get('.oxd-select-dropdown > :nth-child(4)').click();                                                                                                                             // this command is used for selecting the blood type from the blood type dropdown
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-row > .oxd-grid-3 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('test',{delay:100})              // this command is used for typing the nickname in the nickname field
    cy.get('.orangehrm-card-container > .oxd-form > .oxd-form-actions > .oxd-button').click();                                                                                          // this command is used for clicking the save button to save the edited personal details



    cy.logout() // This command is used for calling the logout command from the commands.js file to logout from the OrangeHRM website

});
