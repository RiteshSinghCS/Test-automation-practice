export {};

// Topic 10: Abstraction — abstract classes and interfaces

abstract class Shape {
  abstract area(): number;

  describeArea(): string {
    return this.area().toFixed(2);
  }
}

class Circle extends Shape {
  constructor(private readonly radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(
    private readonly width: number,
    private readonly height: number,
  ) {
    super();
  }

  area(): number {
    return this.width * this.height;
  }
}

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`Logger: ${message}`);
  }
}

const shapes: Shape[] = [new Circle(5), new Rectangle(4, 6)];
console.log(`Circle area: ${shapes[0].describeArea()}`);
console.log(`Rectangle area: ${shapes[1].describeArea()}`);

const logger: Logger = new ConsoleLogger();
logger.log("Test run started");

// Expected output:
// Circle area: 78.54
// Rectangle area: 24.00
// Logger: Test run started
