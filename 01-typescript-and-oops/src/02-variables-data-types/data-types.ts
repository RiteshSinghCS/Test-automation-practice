export {};

// Topic 2: Variables, constants & data types

const employeeName: string = "Asha";
let isActive: boolean = true;
const scores: number[] = [85, 92, 78];

// A tuple has a fixed position-based structure.
const coordinates: [number, number] = [28.61, 77.20];

enum UserRole {
  Tester = "Tester",
  Developer = "Developer",
}

type WorkStatus = "NotStarted" | "InProgress" | "Completed";
const role: UserRole = UserRole.Tester;
let status: WorkStatus = "InProgress";

console.log(`Employee: ${employeeName}`);
console.log(`Active: ${isActive}`);
console.log(`Scores: ${scores.join(", ")}`);
console.log(`Coordinates: ${coordinates[0].toFixed(2)}, ${coordinates[1].toFixed(2)}`);
console.log(`Role: ${role}`);
console.log(`Status: ${status}`);

// Demonstrate reassignment with let.
status = "Completed";
isActive = false;
