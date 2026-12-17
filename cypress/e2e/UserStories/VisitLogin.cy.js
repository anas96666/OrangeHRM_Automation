
before(() => {
    cy.clearCookies(); // This command is used for clearing the cookies before the test
    cy.clearLocalStorage(); // This command is used for clearing the local storage before the test
})

it.only('Login', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); // This command is used for visiting the URL of the OrangeHRM website

    // ******** This below command is for login *********
    
    cy.get('[name="username"]').type('admin',{delay:200});          // this command is used for typing the username in the username field, delay is used for typing the username slowly
    cy.get('[name="password"]').type('admin123',{delay:200});       // this command is used for typing the password in the password field, delay is used for typing the username slowly
    cy.get('.oxd-button').click();                                  // this command is used for clicking the login button

});