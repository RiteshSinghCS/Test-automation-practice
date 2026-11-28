export {};

// Topic 8: Inheritance — extends and super

class Vehicle {
  constructor(public readonly brand: string) {}

  start(): void {
    console.log(`${this.brand} is starting.`);
  }
}

class Car extends Vehicle {
  constructor(
    brand: string,
    public readonly model: string,
  ) {
    super(brand);
  }
}

const car = new Car("Toyota", "Corolla");

console.log(`Vehicle brand: ${car.brand}`);
console.log(`Car model: ${car.model}`);
car.start();

// Expected output:
// Vehicle brand: Toyota
// Car model: Corolla
// Toyota is starting.
