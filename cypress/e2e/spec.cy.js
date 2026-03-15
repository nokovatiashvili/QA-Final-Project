describe('Registration', () => {

  //რეგისტრაცია უკვე რეგისტრირებული ელ.ფოსტით

  it('Should register unsuccessfully', () => {

    cy.visit('https://testzootopia.loremipsum.ge/ka/register')
    cy.get('.ismile').eq(0).type('Noko Vatiashvili')
    cy.get('.imail').eq(0).type('noko.vatiashvili@gmail.com')
    cy.get('.ipir').type(59001122691)
    cy.get('.itel').eq(0).type(598051818)
    cy.get('.ipass').eq(0).type('smartacademy1')
    cy.get('.ipass').eq(1).type('smartacademy1')
    cy.get('#Rectangle_517').click({ force: true })
    cy.get('.regsub').click()

  })
})

//რეგისტრაცია ახალი ელ.ფოსტით

it('Should register successfully with new email', () => {
  cy.visit('https://testzootopia.loremipsum.ge/ka/register')
  cy.get('.ismile').eq(0).type('Nodar Vatiashvili')
  cy.get('.imail').eq(0).type('nodar.vatiashvili.bba21@gipa.ge')
  cy.get('.ipir').type(59001010284)
  cy.get('.itel').eq(0).type(598007445)
  cy.get('.ipass').eq(0).type('smartacademy1')
  cy.get('.ipass').eq(1).type('smartacademy1')
  cy.get('#Rectangle_517').click({ force: true })
  cy.get('.regsub').click()

})

describe('Login', () => {

  it('Should log in successfully', () => {

    cy.fixture('example').then((data) => {

      cy.visit('https://testzootopia.loremipsum.ge/ka')
      cy.get('#Rectangle_586').click({ force: true })
      cy.get('.imail').eq(0).type(data.user.email)
      cy.get('.ipass').type(data.user.password)
      cy.get('.form-button').eq(0).click()
      cy.contains('პროფილ').should('be.visible')

    })

  })

})

describe('Shopping Cart', () => {

  
    beforeEach(() => {
    cy.login()
  })

  it('Should add item to cart', () => {

    cy.get('.burger-span').eq(0).click()
    cy.get('#Rectangle_645').click()
    cy.get('.category-drop-title').eq(0).click()
    cy.get('.category-drop-viewall').eq(0).click()
    cy.get('img[src="/uploads/Product/909661761391995.jpg"]').eq(0).click()
    cy.get('.add-pro').click()
    cy.contains('დამატებულია').should('be.visible')

  })

})

describe('Change data', () => {

  
    beforeEach(() => {
    cy.login()
  })

  it('Should change name', () => {

    cy.get('#Rectangle_586').click({ force: true })
    cy.get('.editt').eq(0).click()
    cy.get('.redinput').eq(0).type('Vatiashvili Noko{enter}')

  })
})