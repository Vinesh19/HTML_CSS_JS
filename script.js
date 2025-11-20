// this is single line comment

/* this is multi line 
comment */

// using "let" (modern way, block-scoped)
// let studentName = "Rahul";
// let studentAge = 25;
// let isEnrolled = true;

// console.log("Student Name: ", studentName);

// // using "const" (for constants, cannot be reassigned)
// const schoolName = "ABC School";
// const foundedYear = 1990;

// console.log("School Name: ", schoolName);

// // using "var" (old way, function-scoped)
// var oldStyleVariable = "Old Style Variable";

// console.log("Old Style Variable: ", oldStyleVariable);
// studentAge = 21;
// console.log("Updated Student Age: ", studentAge);

// oldStyleVariable = "New Value";
// console.log("Updated Old Style Variable: ", oldStyleVariable);

// function random1() {
//   let a = 10;
//   var c = 30;
//   {
//     console.log("a", a);
//     console.log("c", c);
//   }
//   {
//     a = 11;
//     c = 31;
//     console.log("a", a);
//     console.log("c", c);
//   }
//   {
//     let a = 12;
//     var c = 32;
//     console.log("a", a);
//     console.log("c", c);
//   }

//   console.log("a", a);
//   console.log("c", c);
// }

// // DATA TYPES
// // 1. Number
// let number = NaN;

// console.log("number", number, " | Type: ", typeof number);

// // 2. String
// let singleQuote = "Vande Mataram";
// let doubleQuote = "JS is Awesome";
// let doubleQuote1 =
//   "JS is Awesome, this is a 'new' string " + studentName + " continue";
// //template literal, string interpolation
// let backtick = `Vande Mataram ${studentName} "ji"`;

// console.log("singleQuote", singleQuote, " | Type: ", typeof singleQuote);
// console.log("doubleQuote", doubleQuote1, " | Type: ", typeof doubleQuote1);
// console.log("backtick", backtick, " | Type: ", typeof backtick);

// console.log("string length", backtick.length);
// console.log("string upper", backtick.toUpperCase());
// console.log("string lower", backtick.toLowerCase());

// // 3. Boolean
// let isTrue = true;
// let isFalse = false;
// let testResult = 85 > 60;

// console.log("isTrue", isTrue, " | Type: ", typeof isTrue);
// console.log("isFalse", isFalse, " | Type: ", typeof isFalse);
// console.log("testResult", testResult, " | Type: ", typeof testResult);

// // 4. UNDEFINED - variable declared , but not assigned
// let notAssignedYet,
//   explicitUndefined = undefined;
// console.log(
//   "notAssignedYet",
//   notAssignedYet,
//   " | Type: ",
//   typeof notAssignedYet
// );
// console.log(
//   "explicitUndefined",
//   explicitUndefined,
//   " | Type: ",
//   typeof explicitUndefined
// );

// // 5. NULL - Intentional empty value
// let emptyValue = null;
// console.log("emptyValue", emptyValue, " | Type: ", typeof emptyValue);

// // 6. OBJECT  - complex data type
// let student = {
//   name: "Rahul",
//   age: 25,
//   isEnrolled: true,
//   courses: ["JS", "Python", "C++"],
//   grade: "A",
//   address: {
//     city: "New Delhi",
//     state: "Delhi",
//     country: "India",
//   },
// };

// console.log("Student object", student, " | Type: ", typeof student);
// console.log("Student name", student.name, " | Type: ", typeof student.name);

// // 7. ARRAY - collection of values
// let fruits = ["apple", "banana", "orange"];
// console.log("Fruits array", fruits, " | Type: ", typeof fruits);

// let number1 = [1, 2, 3, 4, 5];
// console.log("Number array", number1, " | Type: ", typeof number1);

// let mixedArray = [
//   1,
//   "apple",
//   true,
//   null,
//   undefined,
//   [1, 2, 3],
//   { name: "Rahul" },
// ];
// console.log("Mixed array", mixedArray, " | Type: ", typeof mixedArray);

// function greet(name) {
//   console.log("Hello, " + name + "!");
// }

// console.log("Function: ", greet, " | type: ", typeof greet);
// greet("Raj");

// OPERATORS
// 1. Arithmetic Operators
// let a = 15;
// b = 4;

// console.log("Addition: ", a + b);
// console.log("Subtraction: ", a - b);
// console.log("Multiplication: ", a * b);
// console.log("Division: ", a / b);
// console.log("Modulus: ", a % b);
// console.log("Exponent: ", a ** b); //15^4

// Increment and Decrement
// let counter = 10; // counter++ => counter = counter + 1
// console.log("Initial counter: ", counter);
// console.log("Post-increment: ", counter++);
// console.log("Counter after post-increment: ", counter);

// console.log("Pre-increment: ", ++counter); // counter = counter + 1
// console.log("Counter after pre-increment: ", counter);

// console.log("post-decrement: ", counter--);
// console.log("Counter after post-decrement: ", counter);

// console.log("pre-decrement: ", --counter);
// console.log("Counter after pre-decrement: ", counter);

// 2. Assignment Operators
let x = 10;
// console.log("x: ", x);

// x += 5; // x = x + 5
// console.log("x += 5: ", x);
// x -= 3; // x = x - 3
// console.log("x -= 3: ", x);
// x *= 2; // x = x * 2
// console.log("x *= 2: ", x);
// x /= 4; // x = x / 4
// console.log("x /= 4: ", x);
// x %= 3; // x = x % 3
// console.log("x %= 3: ", x);
// x **= 2; // x = x ** 2
// console.log("x **= 2: ", x);

// 3. Comparison Operators
let p = 1;
r = 1;
let q = "10";

// console.log(p == q);
// console.log(p === q);
// console.log(p != q);
// console.log(p !== q);

// 4. Relational Operators
// console.log(p <= 10);

// 5. LOGICAL OPERATORS
// console.log(p && r);
// console.log(p || r);
// console.log(!p);

// const itemPrice = 150,
//   discountThreshold = 100,
//   discountPercentage = 10;

// let finalPrice,
//   discountApplied = false,
//   discountAmount = 0;

// if (itemPrice > discountThreshold) {
//   discountAmount = itemPrice * (discountPercentage / 100);
//   finalPrice = itemPrice - discountAmount;
//   discountApplied = true;
// } else {
//   finalPrice = itemPrice;
//   console.log("No discount applied.");
// }

// console.log("Final Price: ", finalPrice.toFixed(2));
// console.log("Discount Applied: ", discountApplied);
// console.log("Discount Amount: ", discountAmount);

const price = 175,
  threshold = 100,
  discountPercent = 10;

const finalPrice =
  price > threshold ? price - (price * discountPercent) / 100 : price;
console.log("Final Price: ", finalPrice.toFixed(2));

const isDiscountApplied = price > threshold ? true : false;
console.log("Discount Applied: ", isDiscountApplied);
