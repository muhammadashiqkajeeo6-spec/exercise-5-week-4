// TODO: Create a multiline string using template literals
const multiLineMessage = `Welcome to Module 1: Front-End Web Development!
Today we are mastering ES6+ features:
- Template literals for cleaner strings
- Arrow functions for concise syntax`;

console.log("--- Multiline String ---");
console.log(multiLineMessage);


// TODO: Create a function that uses template literals for HTML generation
function generateUserCard(name, role, course) {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p>Role: ${role}</p>
      <p>Course: ${course}</p>
    </div>
  `;
}

console.log("\n--- HTML Generation ---");
console.log(generateUserCard("Alex", "Trainee", "Front-End Web Development"));


// TODO: Convert regular functions to arrow functions
// Regular function example:
// function addNumbers(a, b) {
//   return a + b;
// }
const addNumbers = (a, b) => a + b;

// Regular function with single parameter example:
// function greetUser(username) {
//   return `Hello, ${username}!`; // } const greetUser = username => `Hello, ${username}!`;

console.log("\n--- Arrow Functions ---");
console.log("Sum:", addNumbers(10, 5));
console.log(greetUser("ashiq"));


// TODO: Use arrow functions with array methods
const scores = [45, 78, 92, 60, 85];

// .map() to add 5 bonus points to each score
const boostedScores = scores.map(score => score + 5);

// .filter() to get passing scores (70 and above)
const passingScores = boostedScores.filter(score => score >= 70);

// .reduce() to calculate the total of passing scores
const totalPassingScore = passingScores.reduce((total, score) => total + score, 0);

console.log("\n--- Arrow Functions with Array Methods ---");
console.log("Original Scores:", scores);
console.log("Boosted Scores (+5):", boostedScores);
console.log("Passing Scores (>=70):", passingScores);
console.log("Total of Passing Scores:", totalPassingScore);