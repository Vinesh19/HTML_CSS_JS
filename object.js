// const student = {
//   naam: "Ansh",
//   age: 21,
//   grade: "A",
// };

// console.log("Object literal ", student);

// const teacher = new Object();
// teacher.naam = "Radhey";
// teacher.subject = "Maths";

// console.log("Using new Obj ", teacher);

// const person = {
//   type: "Human",
//   speak: function () {
//     return "Hello!";
//   },
// };

// const employee = Object.create(person);

// employee.job = "Developer";
// console.log("Using Obj.create : ", employee.type);
// console.log("Using Obj.create : ", employee);

// ACCESSING PROPERTIES

// const student = {
//   naam: "Ansh",
//   age: 21,
//   grade: "A",
//   "college name": "IIT",
// };

// console.log("Dot notation: ", student.naam);
// console.log("Bracket notation: ", student["age"]);
// console.log("Bracket notation: ", student["college name"]);

// const propertyName = "grade";
// console.log("Dynamic access: ", student[propertyName]);

// ADDING & MODIFYING

// student.email = "anshsolanki11@gmail.com";
// student["phone number"] = "983747383";

// student.age = 25;

// DELETE
// delete student["phone number"];
// console.log("student: ", student);

// const calculator = {
//   x: 10,
//   y: 5,

//   add: function () {
//     return this.x + this.y;
//   },

//   subtract: function () {
//     return this.x - this.y;
//   },

//   multiply: () => {
//     return this.x * this.y;
//   },

//   getInfo() {
//     return {
//       sum: this.add(),
//       difference: this.subtract(),
//       values: [this.x, this.y],
//     };
//   },
// };

// console.log("Add ", calculator.add());
// console.log("Subtract:  ", calculator.subtract());
// console.log("Multiply:  ", calculator.multiply());
// console.log("Multiply:  ", calculator.getInfo());

// const sampleObj = { a: 1, b: 2, c: 3 };

// console.log("Keys: ", Object.keys(sampleObj));

// console.log("Values: ", Object.values(sampleObj));

// console.log("Entries: ", Object.entries(sampleObj));

// console.log("Has property: ", sampleObj.hasOwnProperty("a"));

// OBJECT COPYING

// const original = {
//   x: 1,
//   y: { z: 2 },
// };

// // shallow copy
// const shallowCopy1 = Object.assign({}, original);

// // Shallow copy
// const shallowCopy2 = { ...original };

// // Deep copy
// const deepCopy = JSON.parse(JSON.stringify(original));

// original.x = 100;
// original.y.z = 200;

// console.log("Original: ", original);
// console.log("Shallow copy 1: ", shallowCopy1);
// console.log("Shallow copy 2: ", shallowCopy2);
// console.log("Deep copy: ", deepCopy);

// OBJECT DESTRUCTURING

// const userProfile = {
//   username: "Dhruv",
//   email: "dhruv11@gmail.com",
//   age: 20,
//   preference: {
//     theme: "light",
//     language: "Hindi",
//   },
// };

// const { username, email } = userProfile;

// const {
//   preference: { theme, language },
// } = userProfile;

// const { age: userAge } = userProfile;
// console.log(" theme ", userProfile);
