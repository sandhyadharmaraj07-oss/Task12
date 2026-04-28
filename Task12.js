const add = (a, b) => a + b;

const a = prompt("Enter first value:");
const b = prompt("Enter second value:");

console.log(a + " + " + b + " = " + add(Number(a), Number(b)));