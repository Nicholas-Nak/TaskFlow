describe("Projects", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("has the default Inbox project without a delete button", () => {
    cy.contains("#projects-container .project", "Вхідний")
      .find(".icon-delete-btn")
      .should("not.exist");
  });

  it("creates a new project", () => {
    cy.createProject("Interview prep");

    cy.contains("#projects-container .project", "Interview prep").should("be.visible");
  });

  it("does not create a project with a name of only spaces", () => {
    cy.get("#projects-container .project").then(($projects) => {
      const countBefore = $projects.length;

      cy.createProject("   ");

      cy.get("#projects-container .project").should("have.length", countBefore);
    });
  });

  it("renames a project", () => {
    cy.createProject("Old name");

    cy.contains("#projects-container .project", "Old name").find(".icon-edit-btn").click();
    cy.get("#project-rename-input").clear().type("New name");
    cy.get("#project-rename-submit").click();

    cy.contains("#projects-container .project", "New name").should("be.visible");
    cy.contains("#projects-container .project", "Old name").should("not.exist");
  });

  it("deletes a project after confirmation", () => {
    cy.createProject("Temporary");

    cy.contains("#projects-container .project", "Temporary").find(".icon-delete-btn").click();
    cy.get("#delete-confirm-dialog").should("be.visible");
    cy.get("#confirm-delete-btn").click();

    cy.contains("#projects-container .project", "Temporary").should("not.exist");
  });

  it("keeps the project when deletion is cancelled", () => {
    cy.createProject("Keep me");

    cy.contains("#projects-container .project", "Keep me").find(".icon-delete-btn").click();
    cy.get("#cancel-delete-btn").click();

    cy.contains("#projects-container .project", "Keep me").should("be.visible");
  });
});