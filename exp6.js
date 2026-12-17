const values = [1, 2, 3, 4, 5];

const [x, a, b, ...y] = values;

console.log("x=", x);
console.log("a=", a);
console.log("b=", b);
console.log("Rest of Array in y=", y);