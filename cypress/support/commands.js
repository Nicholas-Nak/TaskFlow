// Opens a project from the sidebar by its name
Cypress.Commands.add("openProject", (name) => {
  cy.contains("#projects-container button.inbox", name).click();
  cy.get("#project-header-name").should("have.text", name);
});

// Creates a new project through the "+ Новий проект" dialog
Cypress.Commands.add("createProject", (name) => {
  cy.get("#New-project").click();
  cy.get("#project-input").type(name);
  cy.get("#project-submit").click();
});

// Creates a task in the currently opened project
Cypress.Commands.add("createTask", ({ title, date, priority } = {}) => {
  cy.get("#create-task-btn").click();
  cy.get("#task-title-input").type(title);
  if (date) {
    cy.get("#task-date-input").type(date);
  }
  if (priority) {
    cy.get("#task-priority-select").select(priority);
  }
  cy.get("#task-submit").click();
});