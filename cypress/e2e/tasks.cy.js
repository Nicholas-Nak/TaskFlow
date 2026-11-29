describe("Tasks", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.openProject("Вхідний");
  });

  it("creates a task", () => {
    cy.createTask({ title: "Learn Cypress", priority: "high" });

    cy.contains(".task-card", "Learn Cypress")
      .should("be.visible")
      .find(".task-priority")
      .should("have.text", "HIGH");
  });

  it("does not create a task with a title of only spaces", () => {
    cy.createTask({ title: "   " });

    cy.get(".task-card").should("not.exist");
    cy.contains("Завдань не знайдено.").should("be.visible");
  });

  it("shows HTML in the title as plain text (XSS check)", () => {
    const title = "<img src=x onerror=alert(1)>";

    cy.createTask({ title });

    cy.contains(".task-title", title).should("be.visible");
    cy.get(".task-title img").should("not.exist");
  });

  it("edits a task", () => {
    cy.createTask({ title: "Draft title" });

    cy.contains(".task-card", "Draft title").find(".edit-btn").click();
    cy.get("#task-title-input").clear().type("Final title");
    cy.get("#task-submit").click();

    cy.contains(".task-title", "Final title").should("be.visible");
    cy.contains(".task-title", "Draft title").should("not.exist");
  });

  it("marks a task as completed and updates the counters", () => {
    cy.createTask({ title: "Finish lab" });

    cy.contains(".task-card", "Finish lab").find(".task-checkbox").check();

    cy.contains(".task-card", "Finish lab").should("have.class", "completed");
    cy.get("#project-header-status")
      .should("contain", "0 активних")
      .and("contain", "1 завершених");
  });

  it("deletes a task", () => {
    cy.createTask({ title: "Remove me" });

    cy.contains(".task-card", "Remove me").find(".delete-btn").click();

    cy.contains(".task-title", "Remove me").should("not.exist");
  });

  it("searches tasks case-insensitively", () => {
    cy.createTask({ title: "Buy milk" });
    cy.createTask({ title: "Read a book" });

    cy.get("#search-input-text").type("BOOK");

    cy.get(".task-card").should("have.length", 1);
    cy.contains(".task-title", "Read a book").should("be.visible");
  });

  it("sorts tasks by priority from high to low", () => {
    cy.createTask({ title: "Low task", priority: "low" });
    cy.createTask({ title: "High task", priority: "high" });
    cy.createTask({ title: "Medium task", priority: "medium" });

    cy.get("#priority-select").select("priority");

    cy.get(".task-title").then(($titles) => {
      const titles = [...$titles].map((el) => el.textContent);
      expect(titles).to.deep.equal(["High task", "Medium task", "Low task"]);
    });
  });
});

describe("Persistence (LocalStorage)", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.openProject("Вхідний");
  });

  it("keeps tasks and their status after reload", () => {
    cy.createTask({ title: "Persistent task" });
    cy.contains(".task-card", "Persistent task").find(".task-checkbox").check();

    cy.reload();
    cy.openProject("Вхідний");

    cy.contains(".task-card", "Persistent task")
      .should("have.class", "completed")
      .find(".task-checkbox")
      .should("be.checked");
  });

  // Regression test: createdAt was not restored from LocalStorage,
  // so sorting by creation date broke after a page reload.
  it("keeps the creation order after reload", () => {
    cy.createTask({ title: "First task" });
    cy.createTask({ title: "Second task" });

    cy.reload();
    cy.openProject("Вхідний");
    cy.get("#priority-select").select("creatDate");

    cy.get(".task-title").first().should("have.text", "Second task");
    cy.get(".task-title").last().should("have.text", "First task");
  });
});