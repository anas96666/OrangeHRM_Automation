


it.only('Logout', function() {
    cy.get('.oxd-userdropdown-tab > .oxd-icon').click(); // this command is used for clicking the user dropdown menu
    cy.get(':nth-child(4) > .oxd-userdropdown-link').click(); // this command is used for clicking the logout option from the user dropdown menu
})