export {};

// Topic 1: Introduction to TypeScript & first program

const learnerName: string = "TypeScript";

function addNumbers(first: number, second: number): number {
  return first + second;
}

console.log(`Hello, ${learnerName}!`);
console.log(`The sum is: ${addNumbers(7, 8)}`);

// Expected output:
// Hello, TypeScript!
// The sum is: 15
