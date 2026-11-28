export {};

// Topic 7: Encapsulation with public, private, protected, getter/setter

class BankAccount {
  public readonly holderName: string;
  private balance: number;
  protected readonly accountType: string;

  constructor(holderName: string, openingBalance: number) {
    this.holderName = holderName;
    this.balance = openingBalance;
    this.accountType = "Savings";
  }

  get currentBalance(): number {
    return this.balance;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than zero.");
    }
    this.balance += amount;
  }
}

const account = new BankAccount("Neha", 1000);

console.log(`Account holder: ${account.holderName}`);
console.log(`Initial balance: ${account.currentBalance}`);
account.deposit(500);
console.log("Deposited: 500");
console.log(`Updated balance: ${account.currentBalance}`);

// Expected output:
// Account holder: Neha
// Initial balance: 1000
// Deposited: 500
// Updated balance: 1500

// The following would be compile-time errors and are intentionally not run:
// account.balance = 0;       // Error: balance is private.
// account.accountType;       // Error: accountType is protected.
