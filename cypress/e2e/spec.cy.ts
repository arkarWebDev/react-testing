describe("Todo App E2E", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("renders header", () => {
    cy.contains("Simple Todo App").should("be.visible");
  });

  it("adds new task", () => {
    cy.addTask("Cypress is fun.");

    cy.contains("Cypress is fun.").should("be.visible");
    cy.get('[data-testid="todo-input"]').should("have.value", "");
  });

  it("toggle todo complete state", () => {
    cy.addTask("Learn Testing.");
    cy.contains("Learn Testing.")
      .should("not.have.class", "line-through")
      .click();
    cy.contains("Learn Testing.").should("have.class", "line-through").click();
    cy.contains("Learn Testing.")
      .should("not.have.class", "line-through")
      .click();
  });

  it("filter are works correctly", () => {
    cy.addTask("Task 1");
    cy.addTask("Task 2");
    cy.addTask("Task 3");

    // complete one task
    cy.contains("Task 3").click();

    // filter:Complete
    cy.get('[data-testid="filter-select"]').select("complete");
    cy.contains("Task 1").should("not.exist");
    cy.contains("Task 2").should("not.exist");
    cy.contains("Task 3").should("be.visible");

    // filter:onGoing
    cy.get('[data-testid="filter-select"]').select("ongoing");
    cy.contains("Task 1").should("be.visible");
    cy.contains("Task 2").should("be.visible");
    cy.contains("Task 3").should("not.exist");

    // filter:All
    cy.get('[data-testid="filter-select"]').select("all");
    cy.contains("Task 1").should("be.visible");
    cy.contains("Task 2").should("be.visible");
    cy.contains("Task 3").should("be.visible");
  });

  it("searches tasks", () => {
    cy.addTask("Buy coffee");
    cy.addTask("Read books");
    cy.addTask("Write code");

    // search
    cy.get('[data-testid="search-input"]').type("code");
    cy.contains("Buy coffee").should("not.exist");
    cy.contains("Read books").should("not.exist");
    cy.contains("Write code").should("be.visible");

    // clear search
    cy.get('[data-testid="search-input"]').clear();
    cy.contains("Buy coffee").should("be.visible");
    cy.contains("Read books").should("be.visible");
    cy.contains("Write code").should("be.visible");
  });

  it("show empty state message", () => {
    cy.contains("No task found.").should("be.visible");

    cy.get('[data-testid="search-input"]').type("E2E is amazing!!!");
    cy.contains("No task found.").should("be.visible");
  });
});
