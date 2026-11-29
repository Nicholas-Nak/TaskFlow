import { dateFromToday } from "../support/utils";

describe("Date filters and overview", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.openProject("Вхідний");
  });

  it("shows a task due today in 'Сьогодні'", () => {
    cy.createTask({ title: "Today task", date: dateFromToday(0) });
    cy.createTask({ title: "Tomorrow task", date: dateFromToday(1) });

    cy.get("#btn-today").click();

    cy.contains(".task-title", "Today task").should("be.visible");
    cy.contains(".task-title", "Tomorrow task").should("not.exist");
  });

  it("shows a task due tomorrow in 'Майбутні'", () => {
    cy.createTask({ title: "Today task", date: dateFromToday(0) });
    cy.createTask({ title: "Tomorrow task", date: dateFromToday(1) });

    cy.get("#btn-upcoming").click();

    cy.contains(".task-title", "Tomorrow task").should("be.visible");
    cy.contains(".task-title", "Today task").should("not.exist");
  });

  it("does not show a task without a date in date filters", () => {
    cy.createTask({ title: "No date task" });

    cy.get("#btn-today").click();
    cy.contains(".task-title", "No date task").should("not.exist");

    cy.get("#btn-upcoming").click();
    cy.contains(".task-title", "No date task").should("not.exist");
  });

  it("shows a completed task in 'Завершено'", () => {
    cy.createTask({ title: "Done task" });
    cy.contains(".task-card", "Done task").find(".task-checkbox").check();

    cy.get("#btn-completed").click();

    cy.contains(".task-title", "Done task").should("be.visible");
  });

  it("counts an overdue task on the overview, but not a task due today", () => {
    cy.createTask({ title: "Yesterday task", date: dateFromToday(-1) });
    cy.createTask({ title: "Today task", date: dateFromToday(0) });

    cy.get("#btn-overview").click();

    cy.get(".progress-footer").should("contain", "1 прострочених");
  });

  it("does not count a completed overdue task", () => {
    cy.createTask({ title: "Old task", date: dateFromToday(-1) });
    cy.contains(".task-card", "Old task").find(".task-checkbox").check();

    cy.get("#btn-overview").click();

    cy.get(".progress-footer").should("contain", "0 прострочених");
  });
});