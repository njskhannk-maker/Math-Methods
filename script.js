// document.write(`PI: value ${Math.PI}`);
// document.write("<br><br>");
// document.write(`E: value ${Math.E}`);
// document.write("<br><br>");
// document.write(`SQRT2: value ${Math.SQRT2}`);
// document.write("<br><br>");
// document.write(`SQRT1_2: value ${Math.SQRT1_2}`);
// document.write("<br><br>");
// document.write(`LN2: value ${Math.LN2}`);
// document.write("<br><br>");
// document.write(`LN10: value ${Math.LN10}`);
// document.write("<br><br>");
// document.write(`LOG2E: value ${Math.LOG2E}`);
// document.write("<br><br>");
// document.write(`LOG10E: value ${Math.LOG10E}<br><br>`);

// task 1:
//1. Write a program that takes a positive integer from user & display the following in your browser. 
// a. number 
// b. round off value of the number 
// c. floor value of the number 
// d. ceil value of the number

let num = parseInt(prompt("Enter a positive integer"));
document.write(`number: ${num} <br>`);
document.write(`round off value: ${Math.round(num)} <br>`);
document.write(`floor value: ${Math.floor(num)} <br>`);
document.write(`ceil value: ${Math.ceil(num)}<br><br>`);


// task 2:
// Write a program that takes a negative floating point number from user & display the following in your browser. 
// a. number 
// b. round off value of the number 
// c. floor value of the number 
// d. ceil value of the number  

let num1 = Number(prompt("Enter a negative floating point number"));
document.write(`number: ${num1} <br>`);
document.write(`round off value: ${Math.round(num1)} <br>`);
document.write(`floor value: ${Math.floor(num1)} <br>`);
document.write(`ceil value: ${Math.ceil(num1)} <br><br>`);

// task 3:
// Write a program that displays the absolute value of a number. 
// E.g. absolute value of -4 is 4 & absolute value of 5 is 5

let num2 = Number(prompt("Enter a number"));
document.write(`number: ${num2} <br>`);
document.write(`absolute value: ${Math.abs(num2)} <br><br>`);

// task 4:
// Write a program that simulates a dice using random() method of JS Math class. 
// Display the value of dice in your browser.

let diceValue = Math.floor(Math.random() * 6) + 1;
document.write(`Random dice value: ${diceValue} <br><br>`);

// task 5:
// Write a program that simulates a coin toss using random() method of JS Math class. 
// Display the value of coin in your browser.

let coinValue = Math.random() * 2;

if (coinValue < 1) {
    document.write(`Random coin value: Heads <br><br>`);
}   else {
    document.write(`Random coin value: Tails <br><br>`);
}

// task 6:
// Write a program that shows a random number between 1 and 100 in your browser.

let randomNum = Math.floor(Math.random() * 100) + 1;
document.write(`Random number between 1 and 100: ${randomNum} <br><br>`);

// task 7:
// Write a program that asks the user about his weight. 
// Parse the user input and display his weight in your browser. Possible user inputs can be: 
// a. 50 

let weight = prompt("Enter your weight in kilograms");
let parsedWeight = parseFloat(weight);
document.write(`The weight of user is ${parsedWeight} kilograms <br><br>`);

// b. 50kgs

let weight1 = prompt("Enter your weight in kilograms");
let parsedWeight1 = parseFloat(weight1);
document.write(`The weight of user is ${parsedWeight1} kilograms <br><br>`);

// c. 50.2kgs

let weight2 = prompt("Enter your weight in kilograms");
let parsedWeight2 = parseFloat(weight2);
document.write(`The weight of user is ${parsedWeight2} kilograms <br><br>`);

// d. 50.2kilograms

let weight3 = prompt("Enter your weight in kilograms");
let parsedWeight3 = parseFloat(weight3);
document.write(`The weight of user is ${parsedWeight3} kilograms <br><br>`);


// task 8:
// Write a program that stores a random secret number from 1 to 10 in a variable. 
// Ask the user to input a number between 1 and 10. 
// If the user input equals the secret number, congratulate the user.

let secretNum = Math.floor(Math.random() * 10) + 1;
let userGuess = parseInt(prompt("Guess the secret number between 1 and 10"));
if (userGuess === secretNum) {
    document.write(`Congratulations! You guessed the secret number ${secretNum} correctly! <br><br>`);
} else {
    document.write(`Sorry, the secret number was ${secretNum}. Better luck next time! <br><br>`);
}