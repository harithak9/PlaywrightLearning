/*

Loop Assignments
========================

/*
1.Prime Number
Problem Statement:
Write a JavaScript program to check whether a given number is prime or not using a loop.

A prime number is divisible only by 1 and itself.
If the number is less than or equal to 1, it is not prime.
The for loop checks divisibility from 2 to num - 1.
If any number divides num exactly (num % i === 0), the number is not prime.
*/

let num = 17;
let isPrime = true;
 
if (num <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
}
 
if (isPrime) {
    console.log(num + " is a Prime Number");
} else {
    console.log(num + " is Not a Prime Number");
}
 

/*
2.Print Even Numbers
Problem Statement:
Write a JavaScript program to print all even numbers between 1 and 50 using a loop.
*/

for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

/*
3.Multiplication Table
Problem Statement:
Write a JavaScript program that accepts a number and prints its multiplication table from 1 to 10.
*/

let num1= 7; 

console.log("Multiplication Table of " + num1);

for (let i = 1; i <= 10; i++) {
    console.log(num1 + " x " + i + " = " + (num1 * i));
}



/*
4.Factorial Number
Problem Statement:
Write a JavaScript program to calculate the factorial of a given positive integer using a loop.
*/

let num2 = 5; 
let factorial = 1;

for (let i = 1; i <= num; i++) {
    factorial *= i;
}

console.log("Factorial of " + num2 + " is " + factorial);


/*
5.Count Digits
Problem Statement:
Write a JavaScript program to count the total number of digits present in a given number using a loop.
*/

let num3 = 12345; 
let count = 0;

while (num3 > 0) {
    count++;
    num3 = Math.floor(num3 / 10);
}

console.log("Total number of digits: " + count);


/*
6.Stop the Loop at a Specific Number
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20. Use the break statement to terminate the loop when the number reaches 10.
*/

for (let i = 1; i <= 20; i++) {
    if (i === 10) {
        break;
    }
    console.log(i);
}



/*
7.Skip Even Numbers
Problem Statement:
Write a JavaScript program to print numbers from 1 to 20, but skip all even numbers using the continue statement.
*/

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}

/*
8.Print a 5 × 5 Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print a square containing 5 rows and 5 columns of stars.
*****
*****
*****
*****
*****
*/

const size = 5;

for (let i = 1; i <= size; i++) {
    let row = ""; 
    
    for (let j = 1; j <= size; j++) {
        row += "*"; 
    }

        console.log(row);
}



/*
9.Decreasing Star Pattern
Problem Statement:
Write a JavaScript program using nested loops to print the following pattern:

*****
****
***
**
*

*/


for (let i = 5; i >= 1; i--) {
    let line = '';

    // Inner loop: print stars for the current row
    for (let j = 0; j < i; j++) {
        line += '*';
    }

    // Print the current row
    console.log(line);
}

