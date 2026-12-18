/*
Array Scenario Based Questions
===================================
Scenario-Based JavaScript Array Questions 
*/

/*
1. Employee Management System 
Scenario: 
A company stores employee names in an array. 
Question: 
Declare an array with employee names "Rahul", "Priya", "Amit" and 
perform the following operations: 
1. Add "Sneha" to the employee list  
2. Remove the last employee from the list  
3. Add "Manager" at the beginning of the list  
4. Remove the first employee from the list 
*/


let employees = ["Rahul", "Priya", "Amit"];

console.log("Employee Names:", employees);

// Add "Sneha" to the employee list
employees.push("Sneha");
console.log("After adding a new employee:", employees);

//  Remove the last employee
employees.pop();
console.log("After removing last employee:", employees);

// 3. Add "Manager" at the beginningemployees.unshift("Manager");
employees.unshift("Manager");
console.log("After adding Manager:", employees);

// 4. Remove the first employee
employees.shift();
console.log("After removing first employee:", employees);


/*
2. Shopping Cart Application 
Scenario: 
An e-commerce website manages products in a shopping cart. 
Question: 
Declare an array with "Mobile", "Laptop", "Mouse" and: 
1. Add "Keyboard" to the cart  
2. Display all products in reverse order  
3. Convert all cart items into a single string separated by " | "  
*/

let cart = ["Mobile", "Laptop", "Mouse"];
 
console.log("Original Cart:", cart);
 
// 1. Add "Keyboard" to the cart
cart.push("Keyboard");
console.log("After adding Keyboard:", cart);
 
// 2. Display all products in reverse order
cart.reverse();
console.log("Reverse Order:", cart);
 
// 3. Convert cart items into a single string separated by " | "
let result = cart.join(" | ");
console.log("Cart Items:", result);



/*
3. Browser Tabs Automation 
Scenario: 
A browser automation framework tracks currently opened tabs. 
Question: 
Declare an array with "Google", "YouTube", "ChatGPT" and: 
1. Close the last opened tab  
2. Add "GitHub" as the first tab  
3. Display tabs in reverse order  
*/

let tabs = ["Google", "YouTube", "ChatGPT"];
 
// 1. Close the last opened tab
tabs.pop();
console.log("After closing last tab:", tabs);
 
// 2. Add "GitHub" as the first tab
tabs.unshift("GitHub");
console.log("After adding GitHub:", tabs);
 
// 3. Display tabs in reverse order
console.log(tabs.reverse());
console.log("Tabs in reverse order:", tabs);
 




/*
4. Food Delivery Orders 
Scenario: 
A food delivery application maintains current orders. 
Question: 
Declare an array with "Pizza", "Burger", "Pasta" and: 
1. Add "Sandwich" to the orders  
2. Remove the first order  
3. Display all orders as a comma-separated string  
*/

let orders = ["Pizza", "Burger", "Pasta"];
console.log(orders)
orders.push("Sandwich");

// 2. Remove the first order
orders.shift();
console.log("After removing first order:", orders);

// 3. Display all orders as a comma-separated string
console.log(orders.join(", "));


/*
5. Student Attendance System 
Scenario: 
A school application maintains student attendance. 
Question: 
Declare an array with "Ankit", "Riya", "Karan" and: 
1. Add "Neha" at the beginning  
2. Remove the last student from the list  
3. Create a separate copy of the attendance list 
*/

let students = ["Ankit", "Riya", "Karan"];
 
// 1. Add "Neha" at the beginning
students.unshift("Neha");
console.log("After adding Neha:", students);

// 2. Remove the last student
students.pop();
    console.log("After removing last student:", students);
 
// 3. Create a separate copy of the attendance list
let attendanceCopy = [...students];

console.log("Updated Attendance List:", students);
console.log("Copied Attendance List:", attendanceCopy);



/*
6. QA Test Case Management 
Scenario: 
A QA engineer stores executed test cases. 
Question: 
Declare an array with "LoginTest", "PaymentTest", "SearchTest" and: 
1. Create another copy of the same array  
2. Extract only the first 2 test cases  
3. Display test cases in reverse order  
*/


let testCases = ["LoginTest", "PaymentTest", "SearchTest"];

console.log("Original Test Cases:", testCases);
 
// 1. Create another copy of the same array
let copiedTestCases = [...testCases];
console.log("Copied Test Cases:", copiedTestCases);
 
// 2. Extract only the first 2 test cases
let firstTwo = testCases.slice(0, 2);
console.log("First Two Test Cases:", firstTwo);
 
// 3. Display test cases in reverse order
let reversedTestCases = [...testCases].reverse();
console.log("Reversed Test Cases:", reversedTestCases);
 




/*
7. Movie Recommendation App 
Scenario: 
A movie application stores recommended movies. 
Question: 
Declare an array with "Inception", "Avatar", "Titanic" and: 
1. Add "Interstellar" to the movie list  
2. Replace "Titanic" with "Jawan"  
3. Convert all movie names into a single string separated by "-"  
*/


let movies = ["Inception", "Avatar", "Titanic"];
console.log("Original Movies:", movies);

// 1. Add "Interstellar" to the movie list
movies.push("Interstellar");
console.log("After adding Interstellar:", movies);

// 2. Replace "Titanic" with "Jawan"
movies[2] = "Jawan";
console.log("After replacing Titanic with Jawan:", movies);

// 3. Convert movie names into a single string separated by "-"
let movieString = movies.join("-");
console.log("Movies as a single string:", movieString);

/*
8. Product Inventory Management 
Scenario: 
An admin manages product inventory. 
Question: 
Declare an array with "Mobile", "Laptop", "Tablet", "Camera" and: 
1. Remove "Tablet" from inventory  
2. Add "Smart Watch" after "Laptop"  
3. Create a duplicate copy of updated inventory  
*/


let inventory = ["Mobile", "Laptop", "Tablet", "Camera"];

// 1. Remove "Tablet" from inventory
inventory.splice(2, 1);
console.log("After removing Tablet:", inventory);

// 2. Add "Smart Watch" after "Laptop"
inventory.splice(2, 0, "Smart Watch");
console.log("After adding Smart Watch:", inventory);

// 3. Create a duplicate copy of updated inventory
let duplicateInventory = [...inventory];

console.log("Updated Inventory:", inventory);
console.log("Duplicate Inventory:", duplicateInventory);


/*
9. Online Course Platform 
Scenario: 
An online learning platform stores enrolled courses. 
Question: 
Declare an array with "JavaScript", "Playwright", "Cypress" and: 
1. Remove the first course  
2. Add "TypeScript" at the beginning  
3. Extract only the last 2 courses  
*/

// Declare an array of courses
let courses = ["JavaScript", "Playwright", "Cypress"];
console.log("Original Courses:", courses);

// 1. Remove the first course
courses.shift();
console.log("After removing first course:", courses);

// 2. Add "TypeScript" at the beginning
courses.unshift("TypeScript");
console.log("After adding TypeScript:", courses);

// 3. Extract only the last 2 courses
let lastTwoCourses = courses.slice(-2);
console.log("Last Two Courses:", lastTwoCourses);





/*
10. Music Playlist Application 
Scenario: 
A music app stores favorite songs. 
Question: 
Declare an array with "Song1", "Song2", "Song3" and: 
1. Display playlist in reverse order  
2. Remove the last song  
3. Add "NewSong" at the beginning  
4. Convert playlist into a single string  
*/

let playlist = ["Song1", "Song2", "Song3"];
 
// 1. Display playlist in reverse order
console.log("Reverse Playlist:", [...playlist].reverse());
 
// 2. Remove the last song
playlist.pop();
console.log("After removing last song:", playlist);
 
// 3. Add "NewSong" at the beginning
playlist.unshift("NewSong");
console.log("After adding NewSong:", playlist);
 
// 4. Convert playlist into a single string
let playlistString = playlist.join(", ");
console.log("Playlist as a single string:", playlistString);
 

/*
11. Bug Tracking System 
Scenario: 
A software team tracks bugs using arrays. 
Question: 
Declare an array with "Bug101", "Bug102", "Bug103" and: 
1. Add "Bug104"  
2. Remove "Bug102"  
3. Create a copy of the bug list  
*/

let bugs = ["Bug101", "Bug102", "Bug103"];
console.log("Original Bug List:", bugs);

// 1. Add "Bug104" to the bug list
bugs.push("Bug104");
console.log("After adding Bug104:", bugs);

// 2. Remove "Bug102"
bugs.splice(1, 1);
console.log("After removing Bug102:", bugs);

// 3. Create a copy of the bug list
let duplicateBugs = [...bugs];
console.log("Copied Bug List:", duplicateBugs);


/*
12. Daily Tasks Planner 
Scenario: 
A task planner application stores daily tasks. 
Question: 
Declare an array with "Wake Up", "Exercise", "Study" and: 
1. Add "Meeting" to the task list  
2. Remove the first task  
3. Reverse all tasks  
4. Display all tasks in a single string separated by " -> " 
*/

let tasks = ["Wake Up", "Exercise", "Study"];

// 1. Add "Meeting" to the task list
tasks.push("Meeting");
console.log("After adding Meeting:", tasks);

// 2. Remove the first task
tasks.shift();
console.log("After removing first task:", tasks);

// 3. Reverse all tasks
tasks.reverse();
console.log("After reversing tasks:", tasks);

// 4. Convert tasks into a single string separated by " -> "
let taskString = tasks.join(" -> ");
console.log("Tasks as a single string:", taskString);



/*
13. Mobile Contacts List 
Scenario: 
A mobile app stores contact names. 
Question: 
Declare an array with "Ram", "Shyam", "Mohan" and: 
1. Add "Sita" at the beginning  
2. Remove the last contact  
3. Extract only the first 2 contacts  
*/

let contacts = ["Ram", "Shyam", "Mohan"];
console.log("Original Contacts:", contacts);
 
// 1. Add "Sita" at the beginning
contacts.unshift("Sita");
console.log("After adding Sita:", contacts);
 
// 2. Remove the last contact
contacts.pop();
console.log("After removing last contact:", contacts);
 
// 3. Extract only the first 2 contacts
let firstTwoContacts = contacts.slice(0, 2);
console.log("First Two Contacts:", firstTwoContacts);

/*
14. Sports Team Selection 
Scenario: 
A coach manages selected players. 
Question: 
Declare an array with "Virat", "Rohit", "Gill" and: 
1. Add "Hardik" to the team  
2. Replace "Gill" with "KL Rahul"  
3. Display players in reverse order  
*/

let players = ["Virat", "Rohit", "Gill"];
console.log("Original Players:", players);

// 1. Add "Hardik" to the team
players.push("Hardik");
console.log("After adding Hardik:", players);

// 2. Replace "Gill" with "KL Rahul"
players[2] = "KL Rahul";
console.log("After replacing Gill:", players);

// 3. Display players in reverse order
players.reverse();
console.log("Players in reverse order:", players);


/*
15. Real-Time Automation Framework Scenario 
Scenario: 
An automation framework stores failed test names. 
Question: 
Declare an array with "LoginFail", "CheckoutFail", "SearchFail" and: 
1. Add "ProfileFail"  
2. Remove the first failed test  
3. Create another copy of the failed tests array  
4. Extract only the first 2 failed tests  
5. Replace "CheckoutFail" with "PaymentFail"  
6. Convert all failures into a single comma-separated string
*/


let failedTests = ["LoginFail", "CheckoutFail", "SearchFail"];
console.log("Original Failed Tests:", failedTests);
 
// 1. Add "ProfileFail"
failedTests.push("ProfileFail");
console.log("After adding ProfileFail:", failedTests);
 
// 2. Remove the first failed test
failedTests.shift();
console.log("After removing first failed test:", failedTests);
 
// 3. Create another copy of the failed tests array
let copiedTests = [...failedTests];
console.log("Copied Failed Tests:", copiedTests);
 
// 4. Extract only the first 2 failed tests
let firstTwoTests = failedTests.slice(0, 2);
console.log("First Two Failed Tests:", firstTwoTests);
 
// 5. Replace "CheckoutFail" with "PaymentFail"
failedTests[0] = "PaymentFail";
console.log("After replacing CheckoutFail with PaymentFail:", failedTests);
 
// 6. Convert all failures into a single comma-separated string
let failureString = failedTests.join(", ");
console.log("Failures as a single string:", failureString);

