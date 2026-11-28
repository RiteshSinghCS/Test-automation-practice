export {};

// Topic 12: Generics in OOP — generic classes & functions

interface Identifiable {
  id: number;
  name: string;
}

class Repository<T extends Identifiable> {
  private readonly items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  findById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  getAll(): readonly T[] {
    return this.items;
  }
}

function getNames<T extends { name: string }>(items: readonly T[]): string[] {
  return items.map((item) => item.name.toUpperCase());
}

interface TestCase extends Identifiable {
  priority: "High" | "Medium" | "Low";
}

const testCaseRepository = new Repository<TestCase>();
testCaseRepository.add({ id: 1, name: "Login test", priority: "High" });
testCaseRepository.add({ id: 2, name: "Checkout test", priority: "Medium" });

const first = testCaseRepository.findById(1);
const second = testCaseRepository.findById(2);

if (first !== undefined) {
  console.log(`First item: ${first.name}`);
}
if (second !== undefined) {
  console.log(`Second item: ${second.name}`);
}

const found = testCaseRepository.findById(1);
console.log(`Found item: ${found?.name ?? "Not found"}`);
console.log(`Names: ${getNames(testCaseRepository.getAll()).join(", ")}`);

// Expected output:
// First item: Login test
// Second item: Checkout test
// Found item: Login test
// Names: LOGIN TEST, CHECKOUT TEST
