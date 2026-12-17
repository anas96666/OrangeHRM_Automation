
it.only('Add & Delete Admin', () => {

    // ********* This below command is for adding new user with Admin role *********

cy.get(':nth-child(1) > .oxd-main-menu-item').click();                                                                                             // this command is used for clicking the Admin option from the left side menu
cy.get('.orangehrm-header-container > .oxd-button').click();                                                                                       // this command is used for clicking the Add button to add a new user
cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon').click(); // this command is used for clicking the User Role dropdown (Note: After clikking the dropdown, You must pin the dropdown click on history to can copy option locator)
cy.get('.oxd-select-dropdown > :nth-child(2)').click();                                                                                            // this command is used for selecting the Admin option from the User Role dropdown
cy.get('.oxd-autocomplete-text-input > input').type('A');                                                                                         // this command is used for typing the employee name in the employee name field
cy.wait(4000);                                                                                                                                     // this command is used for waiting for 2 seconds to allow the dropdown to load the employee name
cy.get('.oxd-autocomplete-dropdown > :nth-child(1)').click();                                                                                      // this command is used for selecting the employee name from the dropdown
cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click();                                       // this command is used for clicking the Status dropdown (Note: After clikking the dropdown, You must pin the dropdown click on history to can copy option locator) 
cy.get('.oxd-select-dropdown > :nth-child(2)').click();                                                                                            // this command is used for selecting the Enabled option from the Status dropdown   
cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anasfahad1');                                                        // this command is used for typing the username in the username field
cy.get('.user-password-cell > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                                                    // this command is used for typing the password in the password field
cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('anas1234');                                                          // this command is used for typing the confirm password in the confirm password field
cy.get('.oxd-button--secondary').click();             
cy.wait(4000);                                                                                             // this command is used for clicking the save button to save the new user details


// ********* This below command is for deleting employee using search *********

// cy.get(':nth-child(2) > .oxd-input').type('anasfahad1')                     // this command is used for typing the username in the search field
// cy.get('.oxd-form-actions > .oxd-button--secondary').click();               // this command is used for clicking the search button to search for the employee
// cy.wait(2000);                                                              // this command is used for waiting for 2 seconds to allow the search results to load
// cy.get('.oxd-table-cell-actions > :nth-child(1)').click();                  // this command is used for clicking the delete button to delete the employee
// cy.get('.oxd-button--label-danger').click();                                // this command is used for clicking the confirm delete button to confirm the deletion of the employee

// ********* This below command is for deleting employee using assertion *********
// assertion
cy.get('.oxd-table-body').should('contain', 'anasfahad1').then(() => cy.log('Job title verified')); // This command is used for asserting that the job title exists in the table body and logging a message to the console
cy.wait(4000);
// First find the exact row containing your job title and scrollview
 cy.contains('.oxd-table-row', 'anasfahad1')
 .scrollIntoView({ duration: 300 })
 .should('exist')
 .within(() => {
 // checkbox click
 cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon')
 .click({ force: true });
 // click trash
 cy.get(':nth-child(1) > .oxd-icon')
 .should('be.visible')
         .click({ force: true, multiple: true });
 });
 cy.wait(1000);
 cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click(); // confirm delete
 cy.wait(2000);

})