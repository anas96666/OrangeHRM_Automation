// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// we added it
/// <reference types="cypress" /> 

import 'cypress-mochawesome-reporter/register'; // for report

// npx cypress run --spec "cypress/e2e/integration.cy.js"   // This command is used for runnung the file and producing the report and video