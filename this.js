// "this" is the object that the function is property of

// 1. give method access to their object

// const obj = {
//   naam: "Shumanshu",
//   sing() {
//     return "Vande Mataram " + this.naam;
//   },

//   singAgain() {
//     return this.sing() + " !";
//   },
// };

// // console.log("this: ", this);
// console.log(obj.singAgain());

// 2. Execute same code for multiple objects
// function importantPerson() {
//   console.log(this.naam);
// }

// const naam = "Gaurav";

// // console.log(this);

// const obj1 = {
//   naam: "Ansh2.0",
//   importantPerson: importantPerson,
// };

// const obj2 = {
//   naam: "Pratiksha",
//   importantPerson: importantPerson,
// };

// importantPerson();

// obj1.importantPerson();
// obj2.importantPerson();

// var a = {
//   naam: "vedika",
//   say() {
//     console.log(this);
//   },
// };

// a.say();

// var b = {
//   naam: "Dhruv",
//   say() {
//     return function say2() {
//       console.log(this);
//     };
//   },
// };

// // console.log(b.say());
// b.say()();

// var c = {
//   naam: "Shumanshu",
//   say() {
//     return () => {
//       console.log(this);
//     };
//   },
// };

// c.say()();

// const a = function () {
//   console.log("a ", this);

//   const b = function () {
//     console.log("b ", this);
//     const c = {
//       hi: function () {
//         console.log("c ", this);
//       },
//     };
//     c.hi();
//   };
//   b();
// };

// a();

// const obj = {
//   naam: "Swati",
//   sing() {
//     console.log("a ", this);

//     var anotherFunc = function () {
//       console.log("b ", this);
//     };

//     return anotherFunc.bind(this);
//   },
// };

// obj.sing()();

// function a() {
//   console.log("hii");
// }

// a.call()
// a.apply()

// const gta = {
//   naam: "jay",
//   health: 50,
//   heal(num1, num2) {
//     return (this.health += num1 + num2);
//   },
// };

// const pubg = {
//   naam: "DeepJyoti",
//   health: 30,
// };

// console.log("1: ", pubg);
// gta.heal.call(pubg, 50, 30);
// gta.heal.apply(pubg, [50, 30]);
// console.log("2: ", pubg);

// function currying
function multiply(a, b) {
  return a * b;
}

let multiplyByTwo = multiply.bind(this, 2);

console.log(multiplyByTwo(4));

let multiplyByTen = multiply.bind(this, 10);

console.log(multiplyByTen(4));