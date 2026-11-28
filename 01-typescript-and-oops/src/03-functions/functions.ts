export {};

// Topic 3: Functions — parameters, return types, optional/default parameters

function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

function welcomeUser(name: string, role?: string): string {
  if (role === undefined) {
    return `Welcome, ${name}`;
  }
  return `Welcome, ${name}. Role: ${role}`;
}

function recordAuditEvent(eventName: string, source: string = "Application"): void {
  console.log(`Audit event recorded: ${eventName}`);
  // source is available for real audit logging; kept in the signature to show a default.
  void source;
}

console.log(`Total: ${calculateTotal(5, 5)}`);
console.log(welcomeUser("Riya"));
console.log(welcomeUser("Riya", "QA Engineer"));
recordAuditEvent("Login");

// Expected output:
// Total: 25
// Welcome, Riya
// Welcome, Riya. Role: QA Engineer
// Audit event recorded: Login
