const readline = require('readline-sync');

let name = readline.question("What is your name? ");

console.log("Hello, " + name + "! Welcome to the quiz.\n");

let q1 = readline.question("1. What data type is 'Hello World'? ");
let q2 = readline.question("2. What is 5 + 3? ");
let q3 = readline.question("3. What data type is true or false? ");
let q4 = readline.question("4. What is 10 / 2? ");
let q5 = readline.question("5. What data type is 42? ");

console.log("\n--- Your Answers ---");
console.log("Name: " + name);
console.log("Q1 Answer: " + q1);
console.log("Q2 Answer: " + q2);
console.log("Q3 Answer: " + q3);
console.log("Q4 Answer: " + q4);
console.log("Q5 Answer: " + q5);

console.log("\nThanks for taking the quiz!");
