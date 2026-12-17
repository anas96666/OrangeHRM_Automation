
it.only(('If Statment'), ()=>{

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'); // This command is used for visiting the URL of the OrangeHRM website

    // cy.get('body').should('contain', 'Login').then(() => {
    //     cy.get('[name="username"]').type('admin',{delay:200});          // this command is used for typing the username in the username field, delay is used for typing the username slowly
    //     cy.get('[name="password"]').type('admin123',{delay:200});       // this command is used for typing the password in the password field, delay is used for typing the username slowly
    //     cy.get('.oxd-button').click();     
    // });

    cy.get('.orangehrm-login-slot-wrapper').then(($wrapper) => {
        const wrapperText = $wrapper.text(); // Get the text content of the body and check if it contains "Login"
        cy.log('Wrapper Text:', wrapperText); // Log the text content of the body for debugging purposes
      
        if (wrapperText.includes('Login') ){
          cy.login(); // Call the login command if the text "sogin" is found in the body
        } else {
          // مسار else: مثلاً تسجيل تنبيه أو تنفيذ بديل
          cy.log('The text was not found in the body.'); // Log a message if the text is not found
        }
      });
      


})