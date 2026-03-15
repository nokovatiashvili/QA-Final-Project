Cypress.Commands.add('login', () => {
  cy.visit('https://testzootopia.loremipsum.ge/ka')
  cy.get('#Rectangle_586').click({ force: true })
  cy.get('.imail').eq(0).type('noko.vatiashvili@gmail.com')
  cy.get('.ipass').eq(0).type('smartacademy1')
  cy.get('.form-button').eq(0).click()
  cy.contains('პროფილ').should('be.visible')
})