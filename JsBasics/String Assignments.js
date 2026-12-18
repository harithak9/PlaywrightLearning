/* String Assignments */


/*
Assignment1: 
Problem: 
Count the number of words in a sentence. 
Input: “I am learning javascript” 
Output: 4 
*/


let sentence = "I am learning javascript";
console.log(sentence.split(" ").length);

/*
Assignment2: 
Problem: 
Remove duplicate characters from a string. 
Input: “Programming” 
Output:Progamin 
*/

let char="Programming";
let charArray=char.split('');
console.log(charArray);

let res5 = "";
for (let char of charArray) {
    if (!res5.includes(char)) {
        res5 += char;
    }
}

console.log(res5);


/*
Assignment3: 
Problem: 
Capitalize the first letter of a string. 
Input: “javascript” 
Output: “Javascript” 
*/

let str1 = "javascript";

let result1 = str1.charAt(0).toUpperCase() + str1.slice(1);

console.log(result1);


/*
Assignment4: 
Problem: 
Remove all spaces from a string. 
Input: “Welcome to learn playwright” 
Output:”Welcometolearnplaywright” 
*/

let text = "Welcome to learn playwright";
 let output = text.replaceAll(" ", "");
 console.log(output);

/*
Assignment5: 
Problem: 
Find the number of characters in a string with and without using length. 
*/

//number of characters in a string with using length
let course = "Learn Playwright with Js";
console.log(course.length);

//number of characters in a string with and without using length
let course1 = "Learn Playwright with Js";
let count = 0;

for (let char of course) {
    count++;
}

console.log(count);


/*
Assignment6: 
Problem: 
Count the number of vowels in a string. 
Input:”Javascript” 
Output: 3
*/

let string1 = "Javascript";
let count1 = 0;

for (let char of string1.toLowerCase()) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log("Number of vowels:", count1);

/*
Assignment7: 
Problem: 
Reverse a string given string
string: 'Learn Playwright with Js'
*/

let courseName = "Learn Playwright with Js";
console.log(courseName);

let result="";

for(let i=courseName.length-1;i>=0;i--)
{
    result=result+courseName.charAt(i);
}
console.log("Reverse string: "+result);




