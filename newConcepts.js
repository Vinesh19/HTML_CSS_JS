// Callback queue - task queue
// setTimeout(() => console.log("vande mataram 1"), 0);

// Job queue - Microtask queue
// Promise.resolve("Vande mataram (Promise)").then((data) =>
//   setTimeout(() => console.log(data), 10)
// );

// setTimeout(() => console.log("vande mataram 2"), 10);

// console.log("Vande Mataram 3");

// "Vande Mataram 3"

// HOF - higher order function
// jo functions ko as a argument accept krte hai , aur function ko return krte hai
// const multiplyBy = function (num1) {
//   return function (num2) {
//     return num1 * num2;
//   };
// };

// const multiplyBy = function (num1) {
//   return function (num2) {
//     return num1 * num2;
//   };
// };
// const multiplyBy = (num1) => (num2) => num1 * num2;

// const multiplyByTwo = multiplyBy(2);
// const multiplyByFive = multiplyBy(5);

// console.log(multiplyByTwo(4));
// console.log(multiplyByFive(4));
// console.log(multiplyBy(3)(5));

// Closures , Garbage collection

// function a() {
//   let dadaji = "dadaji";
//   return function b() {
//     let pitaji = "pitaji";

//     return function c() {
//       let apan = "apan";
//       return `${dadaji} > ${pitaji} > ${apan}`;
//     };
//   };
// }

// console.log(a()()());

// const naam = (string) => (naam1) => (naam2) =>
//   console.log(`${string} ${naam1} ${naam2}`);

// naam("Ansh")("Shumanshu")("Dhruv");
