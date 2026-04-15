describe('Todo Tests', () => {
  it('Visits the Todo App Url', () => {
    cy.visit("http://localhost:5173/");
  })

  it('Type in the Input Box',()=>{
    cy.visit("http://localhost:5173/");
    cy.get('input').type('Hello..')
  })
})