/* 
Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.
*/

let price = "500";
let quantity = "3";
let totalprice = price * quantity;
console.log("Total Price is: "+totalprice);  // 1500

/*
Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.
*/

let price2 = "1000";
let tax = "200";
let finalPrice = Number(price2) + Number(tax);
console.log("Final Price is: "+finalPrice);  // 1200    

/*
Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual + expected);
*/

let actual = "100";
let expected = 20;
console.log(actual + expected);  // 10020

/*
Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
What will be the output of:
console.log(actual - expected);
*/
  
console.log(actual - expected);  // 80 :  always converts to numbers


/*
Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
Check the result of:
console.log(actualPrice == expectedPrice); //true : loose equality converts in to numbers
console.log(actualPrice === expectedPrice); //false : doesn't convert anything. one value is a string and the other is a number, so the result is false
*/

/*
Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);

Modify the code so that the assertion gives:
true
*/
let actualPrice = "500";
let expectedPrice = 500;
console.log(Number(actualPrice) === expectedPrice);  // true
console.log(actualPrice === expectedPrice);  // false: 

/*
Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number
*/

let timeout = "30000";
console.log(Number(timeout));
console.log(typeof Number(timeout));

/*
Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345
*/

let orderId = 12345;
console.log("ORDER-"+String(orderId));  // ORDER-12345



/*
Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.
Expected Output:
true
boolean
*/  

let status = "true";
let isActive = Boolean(status);
console.log(isActive);  // true
console.log(typeof isActive);  // boolean
/*
let isActive = "true";
console.log(isActive);
console.log(typeof Boolean(isActive));
*/



/*
Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;
*/

let quantity1 = "5";
let expectedQuantity = 5;
console.log(quantity1 === expectedQuantity);  // false
console.log(Number(quantity1) === expectedQuantity);  // true



/*
Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
1498
*/

let price1 = "799";
let quantity2 = "2";
let discount = "100";
let cartTotal = (Number(price1) * Number(quantity2)) - Number(discount);
console.log(cartTotal);  // 1498