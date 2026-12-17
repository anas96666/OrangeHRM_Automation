// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('login', () =>{

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); // This command is used for visiting the URL of the OrangeHRM website


    // ******** This below command is for login *********
    
    cy.get('[name="username"]').type('admin',{delay:200});          // this command is used for typing the username in the username field, delay is used for typing the username slowly
    cy.get('[name="password"]').type('admin123',{delay:200});       // this command is used for typing the password in the password field, delay is used for typing the username slowly
    cy.get('.oxd-button').click();     

})

Cypress.Commands.add('logout', () =>{
    cy.get('.oxd-userdropdown-tab > .oxd-icon').click(); // this command is used for clicking the user dropdown menu
    cy.get(':nth-child(4) > .oxd-userdropdown-link').click(); // this command is used for clicking the logout option from the user dropdown menu

})

Cypress.Commands.add('AssertionDelete', (item) => {

    cy.get('.oxd-table-body').should('contain', item).then(() => cy.log('Job title verified')); // This command is used for asserting that the job title exists in the table body and logging a message to the console
    cy.wait(4000);
    // First find the exact row containing your job title and scrollview
     cy.contains('.oxd-table-row', item)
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

})