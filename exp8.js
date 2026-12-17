const readline = require("readline-sync");

let a = Number(readline.question("Enter first value: "));
let b = Number(readline.question("Enter second value: "));

if (a % 2 === 0 && b % 2 === 0) {
  console.log("Both numbers are even");
} else if (a % 2 !== 0 && b % 2 !== 0) {
  console.log("Both numbers are odd");
} else if (a % 2 !== 0) {
  console.log("A is odd and B is even");
} else {
  console.log("A is even and B is odd");
}

if (a > 0 && b > 0) {
  console.log("Both numbers are positive");
} else if (a < 0 && b < 0) {
  console.log("Both numbers are negative");
} else if (a > 0 && b < 0) {
  console.log("A is positive and B is negative");
} else if (a < 0 && b > 0) {
  console.log("A is negative and B is positive");
} else {
  console.log("At least one number is zero");
}