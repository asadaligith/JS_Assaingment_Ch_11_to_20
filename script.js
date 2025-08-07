// Task Camparision Operators
// Use the == operator to compare two numeric inputs and demonstrate equality checking
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
if (num1 === num2) {
    console.log("The numbers are equal.");
}
else {
    console.log("The numbers are not equal.");
}

// Implement an age verification program using the >= operator. Display "Eligible" if the age is 18 or greater;
// otherwise, display "Not Eligible".

var age = Number(prompt("Enter your age:"));
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}

//*******2. If-Else & Nested Conditions********** */

//Develop a grading system based on user-provided marks:.

var marks = Number(prompt("Enter your marks:"));
if (marks >= 80) {
    console.log("Grade: 'A' Excellent");
} else if (marks >= 60) {
    console.log("Grade: 'B' Good");
} else if (marks >= 40) {
    console.log("Grade: 'C' Average");
} else {
    console.log("Grade: 'F' Fail");
}

// Create a score evaluation program:
var score = Number(prompt("Enter your score:"));
if (score > 90){
    console.log("Excellent");
}
else if (score > 75 && score <= 90) {
    console.log("Good");
}
else if (score < 75){
    console.log("Needs Improvement");
}

//*******3. Arrays **************/

//Initialize an array containing five fruit names. Then, print both the first and last elements of this array to the console.
var fruits = ["Apple", "Banana", "Cherry", "Mango", "Strawberry"];
console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

// Adding fruit to the array
fruits.push("Orange");
console.log("Updated fruits array:", fruits);

// Removing the last fruit from the array
fruits.pop();
console.log("After removing last fruit:", fruits);

// Adding a new fruit at the beginning of the array
fruits.unshift("Pineapple");
console.log("After adding a new fruit at the beginning:", fruits);

// Removing the first fruit from the array
fruits.shift();
console.log("After removing the first fruit:", fruits);

// insert a new element at a specific index in the array
fruits.splice(2,0,"Grapes");
console.log("After adding Grapes at index 2:", fruits);

// created new array using slice method without changing the original array
var newarry = fruits.slice(1, 3);
console.log("New array using slice method:", newarry);
console.log("Original array after slice:", fruits);


//*******5. Loops **************/
// inverse Table of 5
console.log("Inverse Table of 5:");
for (var i=5; i<=5; i++) {
    for (var j=10; j>=1; j--){
        console.log(i + " * " + j + " = " + (i * j));
    }
}
console.log("Inverse Table of 5 completed.");

// Flag veriable to control the loop
var numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var target = Number(prompt("Enter a number to find in the array between 1 to 10:"));
var found = false;
for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) {
        console.log("Number found at index:", i);
        found = true;
        break; // Exit the loop once the number is found
        
    } 
} if (found === false) {
    console.log("Number not found in the array.");
}