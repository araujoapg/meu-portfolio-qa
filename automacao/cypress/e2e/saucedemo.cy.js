describe('SauceDemo - Fluxos Principais', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Login com sucesso', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory.html');
    cy.contains('Products').should('be.visible');
  });

  it('Login com credenciais inválidas', () => {
    cy.get('#user-name').type('usuario_invalido');
    cy.get('#password').type('senha_errada');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match');
  });

  it('Adicionar e remover produto do carrinho', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_badge').should('have.text', '1');

    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_badge').should('not.exist');
  });

  it('Finalizar compra com sucesso', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();

    cy.get('.btn_inventory').first().click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    cy.get('#first-name').type('Maria');
    cy.get('#last-name').type('Silva');
    cy.get('#postal-code').type('01000-000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();

    cy.contains('Thank you for your order!').should('be.visible');
  });
});