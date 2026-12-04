const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '7afdkj',

  defaultCommandTimeout: 120000,

  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        log(message) {
          console.log(message + '\n\n');
          return null;
        },
      });

      // Reduce common automation indicators. This does not bypass IRCTC IP/WAF restrictions.
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium') {
          launchOptions.args.push('--disable-blink-features=AutomationControlled');
          launchOptions.args.push('--disable-features=WebContentsForceDark');
        }
        return launchOptions;
      });
    },
    chromeWebSecurity: false,
    experimentalModifyObstructiveThirdPartyCode: true
  },
});
