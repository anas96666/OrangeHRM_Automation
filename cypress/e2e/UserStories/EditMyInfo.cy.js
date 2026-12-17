

it.only('Edit My Info', () => {

    cy.get(':nth-child(1) > .oxd-main-menu-item').click();                                      // this command is used for clicking the Admin option from the left side menu
    cy.get(':nth-child(6) > .oxd-main-menu-item').click();                                      // this command is used for clicking the My info option from the left side menu
    cy.get('.employee-image').click();                                                          // this command is used for clicking the profile picture to upload a new profile picture
    cy.get('input[type="file"]').selectFile('cypress/fixtures/image.png',{force: true});        // this command is used for selecting the new profile picture from the local machine
    cy.get('.oxd-button').click();                                                              // this command is used for clicking the save button to save the new profile picture
    cy.wait(4000);
    cy.get(':nth-child(1) > .orangehrm-tabs-item').click();                                     // this command is used for clicking the Personal Details tab to edit the personal details
    cy.wait(2000);

    // Clear all input fields and dropdowns before entering new data
    cy.get('input.oxd-input:visible').each(($el) => {
        cy.wrap($el)
          .click({ force: true })
          .type('{selectall}{backspace}{esc}', { force: true });
      });
      cy.wait(1000); // Wait for 1 second to ensure all input fields are cleared
      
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

})