// Lexical Scope/Environment
// scope where the function is defined

// function printName() {
//   return "Ritika";
// }

// function findName() {
//   let a, b, c;

//   function af() {
//     let a1, b1, c1;
//     for (let i = 0; i < 5; i++) {
//       console.log("Hello");
//     }

//     function af1() {
//       let a2, b2, c2;
//       for (let i = 0; i < 5; i++) {
//         console.log("Hello");
//       }
//     }
//   }

//   return printName();
// }

// function sayMyName() {
//   return findName();
// }

// console.log(window.sayMyName());
// console.log(window);

// Hoisting is a behavior of moving variable & functions declaration at the top

// variable are partially hoisted

// console.log(naam);
// sing();

// // function expression
// var sing2 = function () {
//   console.log("Radhey Radhey");
// };

// sing2();

// var naam = "Swati";

// console.log(naam);

// // function declaration
// function sing() {
//   console.log("Deva shree ganeshaa....");
// }

// a();

// function a() {
//   console.log("ritika");
// }

// function a() {
//   console.log("Swati");
// }

// var favoriteFood = "Orange";

// var foodThoughts = function () {
//   console.log("original favorite food: " + favoriteFood);

//   var favoriteFood = "Apple";

//   console.log("New favorite food: " + favoriteFood);
// };

// foodThoughts();

// function india() {
//   console.log("arguments: ",arguments);

//   console.log("warm");
// }

// var canada = () => {
//   console.log("cold");
// };

// india();

// Variable Environment
// function two() {
//   var isValid;
//   console.log(isValid);
// }

// function one() {
//   var isValid = true;
//   two();
// }

// var isValid = false;
// one();

// two() isValid --undefined
// one() isValid --true
// global() isValid --false

// const person = {
//   naam: "Deepika",
//   age: 22,
//   city: "Indore",
// };

// // for in
// for (let key in person) {
//   console.log(key, " : ", person[key]);
// }

// const fruits = ["a", "b", "c", "d"];

// // for of
// for (let fruit of fruits) {
//   console.log(fruit);
// }

// arguments
// for in
// delete
// eval()
// with

// addToCart("Laptop");

// var cart = [];
// function addToCart(item) {
//   cart.push(item);
// }

// console.log("cart: ", cart);

// let fruits = ["apple", "banana", "orange"];
// let searchItem = "orange";

// let found = fruits.includes(searchItem);
// console.log("Found: ", found);

// let found1 = false;
// for (let i = 0; i < fruits.length; i++) {
//   if (fruits[i] === searchItem) {
//     found1 = true;
//     break;
//   }
// }

// console.log("found: ", found1);

// let str = "Hello world javascript";

// regex
// let noSpace = str.replace(/ /g, "");
// console.log("built in solution: ", noSpace);

// let newStr = "";

// for (let i = 0; i < str.length; i++) {
//   if (str[i] !== " ") {
//     newStr += str[i];
//   }
// }

// console.log("manual solution: ", newStr);

// let arr = [1, 2, 3, 4, 5];

// const multiplyBy3 = (num) => num * 3;

// function multiplyBy5(n) {
//   console.log(n * 5);
// }

// let newArr = arr.map(multiplyBy3);
// let newArr2 = arr.forEach(multiplyBy5);

// console.log("new array: ", newArr);
// console.log("new array 2 : ", newArr2);
