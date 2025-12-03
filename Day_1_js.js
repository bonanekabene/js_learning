//commenting and debugging in js
// Single line comment

/*
  Multi-line comment
*/

// variable declaration
let message = "Hello, World!";
console.log(message); // Output the message to the console



//variable declaration with const
const pi = 3.14159;
console.log("Value of pi:", pi); // Output the value of pi


//checking data types
let num = 42;
let dataType = typeof num;
console.log("Data type of num:", dataType); // Output the data type of num

//string concatenation and manipulation
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log("Full Name:", fullName); // Output the full name


//number Data Type
let ricePrice = 45000
let beansPrice = 70000
let totalPrice = ricePrice + beansPrice
console.log("Total Price:", totalPrice) // Output the total price


//boolean Data Type
let isAvailable = true;
console.log(isAvailable); // Output the boolean value


//underfined Data Type
let undefinedVar;
console.log(undefinedVar); // Output: undefined


//using typeof operator
let sampleString = "Sample";
let sampleNumber = 100;
let sampleBoolean = false;
let sampleUndefined = null;

console.log("Type of sampleString:", typeof sampleString);
console.log("Type of sampleNumber:", typeof sampleNumber);
console.log("Type of sampleBoolean:", typeof sampleBoolean);
console.log("Type of sampleUndefined:", typeof sampleUndefined);


// Debugging with console.log
let a = 10;
let b = 20;
let sum = a + b;
console.log("Sum of a and b:", sum); // Output the sum of a and b
