const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  video:true, // we added it, it record a video for the script running
  reporter: 'cypress-mochawesome-reporter', // we added it, it will generate a report for the script running

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    testIsolation:false
  },
});
