export {};

// Topic 4: Type aliases & interfaces

type TicketStatus = "Open" | "InProgress" | "Closed";

type EmployeeRole = {
  title: string;
  department: string;
};

interface Person {
  id: number;
  name: string;
}

interface Employee extends Person {
  role: EmployeeRole;
}

const employee: Employee = {
  id: 104,
  name: "Riya",
  role: {
    title: "QA Engineer",
    department: "Quality Assurance",
  },
};

const ticketStatus: TicketStatus = "Open";

console.log(`${employee.role.title} - ${employee.name}`);
console.log(`Employee ID: ${employee.id}`);
console.log(`Ticket status: ${ticketStatus}`);

// Expected output:
// QA Engineer - Riya
// Employee ID: 104
// Ticket status: Open
