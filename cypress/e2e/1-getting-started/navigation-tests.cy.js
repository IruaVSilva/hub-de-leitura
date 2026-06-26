describe('Navigation Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000/index.html');
  });

  it('Explorar para navegação de catalogo', () => {
    cy.contains('Explorar Catálogo').click();
    cy.location('pathname').should('include', 'catalog.html');
  });

  it('Navegar para visualização de livro', () => {
    cy.contains('Explorar Catálogo').click();
    cy.get('.view-details').first().click();
    cy.location('pathname').should('include', 'book-details.html');
  });

  it('Adicionar livro ao carrinho', () => {
    cy.contains('Explorar Catálogo').click();
    cy.get('.view-details').first().click();
    cy.get('#add-to-cart-btn').click();
    cy.get('#cart-count').should('contain', '1');
  });
  /*
  it('should navigate to the about page', () => {
    cy.get('[data-cy="about-link"]').click();
    cy.url().should('include', '/about');
  });
  */
});