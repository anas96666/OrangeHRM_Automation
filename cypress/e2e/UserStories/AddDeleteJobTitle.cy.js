
it.only('Add & Delete Job Title', () => {

    // ********* This below command is for adding new job title *********
//cy.get('.oxd-topbar-body-nav > ul > :nth-child(2)').click();                                                               // this command is used for clicking the Admin option from the top menu
cy.get('.oxd-dropdown-menu > :nth-child(1)').click();                                                                      // this command is used for clicking the Job option from the dropdown menu
cy.wait(2000)
cy.get('.oxd-button').click();                                                                                             // this command is used for clicking the Add button to add a new job title
cy.get(':nth-child(2) > .oxd-input').type('QA Engineer12 anas');                                                                // this command is used for typing the job title in the job title field
cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('Is responsible for testing ...');         // this command is used for typing the job description in the job description field
cy.get('input[type="file"]').selectFile('cypress/fixtures/image.png',{force: true});                                       // this command is used for selecting the job specification file from the local machine
cy.wait(3000);
cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-textarea').type('The QA Engineer will work closely ...');  // this command is used for typing the note in the note field
cy.get('.oxd-button--secondary').click();                                                                                  // this command is used for clicking the save button to save the new job title details
cy.wait(4000);

// ********* This below command is for deleting job title using assertion *********
    //assertion
cy.wait(4000);
// First find the exact row containing your job title and scrollview
cy.contains('.oxd-table-row', 'QA Engineer12 anas').scrollIntoView({ duration: 300 }).should('exist').within(() => {
   // checkbox click
   cy.get(':nth-child(1) > .oxd-table-card-cell-checkbox .oxd-icon').click({ force: true });
   // click trash
   cy.get(':nth-child(1) > .oxd-icon').should('be.visible').click({ force: true, multiple: true });
});
cy.wait(1000);
cy.get('.orangehrm-modal-footer > .oxd-button--label-danger').click(); // confirm delete
cy.wait(2000);
});