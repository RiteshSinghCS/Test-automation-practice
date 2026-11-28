export {};

// Topic 11: Generic classes

class Box<T> {
  constructor(private readonly value: T) {}

  getValue(): T {
    return this.value;
  }
}

const stringBox = new Box<string>("Playwright");
const numberBox = new Box<number>(42);

console.log(`String box: ${stringBox.getValue()}`);
console.log(`Number box: ${numberBox.getValue()}`);

// Expected output:
// String box: Playwright
// Number box: 42
