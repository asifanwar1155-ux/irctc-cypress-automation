    cy.visit('https://www.irctc.co.in/nget/train-search', {
      failOnStatusCode: false,
      timeout: 90000,
      onBeforeLoad(win) {
        Object.defineProperty(win.navigator, 'webdriver', { get: () => undefined })
      }
    })

    // Stop with a useful error when IRCTC or the site WAF has blocked the runner.
    cy.location('pathname', { timeout: 90000 }).should('exist')
    cy.get('body', { timeout: 90000 }).should('be.visible').then(($body) => {
      const text = $body.text()
      if (/Access Denied|You do not have permission/i.test(text)) {
        throw new Error(
          'IRCTC returned "Access Denied". The GitHub-hosted runner IP or the browser request was blocked. ' +
          'Run from a permitted residential IP/self-hosted runner, or stop and review the screenshot; changing this Cypress selector will not fix the block.'
        )
      }
    })

    cy.task("log", `Website Fetching completed.........`)
