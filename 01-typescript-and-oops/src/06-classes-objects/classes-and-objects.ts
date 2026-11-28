export {};

// Topic 6: Classes & objects

class Employee {
  constructor(
    public readonly name: string,
    public readonly employeeId: string,
  ) {}

  performTask(task: string): void {
    console.log(`${this.name} is ${task}.`);
  }

  describe(): void {
    console.log(`Employee: ${this.name} (${this.employeeId})`);
  }
}

const firstEmployee = new Employee("Riya", "QA-101");
const secondEmployee = new Employee("Aman", "QA-102");

firstEmployee.describe();
firstEmployee.performTask("testing the login feature");
secondEmployee.describe();
secondEmployee.performTask("testing the checkout feature");

// Expected output:
// Employee: Riya (QA-101)
// Riya is testing the login feature.
// Employee: Aman (QA-102)
// Aman is testing the checkout feature.
