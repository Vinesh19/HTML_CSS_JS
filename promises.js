// A promise is an object that may produce a single
//  value some time in the future  either a resolved value,
//  or a reason that it's not resolved (rejected)
// it has 3 states - Pending , fulfilled , rejected

// functions - First class citizens
// Callback hell / Pyramid of doom
// Inversion of control

// const promise = new Promise((resolve, reject) => {
//   if (true) {
//     resolve("Promise Executed");
//   } else {
//     reject("Promise rejected");
//   }
// });

// Promise chain
// promise
//   .then((res) => {
//     console.log(res);

//     return res + "!";
//   })
//   .then((res2) => {
//     console.log(res2);
//     return res2 + "?";
//   })
//   .then((res3) => {
//     throw Error;
//     console.log(res3 + "!");
//   })
//   .then((res3) => {
//     console.log(res3 + "!");
//   })
//   .catch(() => console.log("errrorrrr !"));

// const cart = ["Laptop", "Mobile", "Dress"];

// createOrder(cart, function () {
//   proceedToPayment(orderId);
// });

// async function name(params) {
//   await createOrder(cart);
//   await proceedToPayment(orderId);
// }

// const promise = createOrder(cart);

// {data: orderId}

// promise
//   .then(function (orderId) {
//     proceedToPayment(orderId);
//   })
//   .catch();

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((response) => {
//     console.log("data response: ", response);

//     if (!response.ok) {
//       throw new Error("Network response was not OK!");
//     }

//     return response.json();
//   })
//   .then((data) => console.log("data received: ", data))
//   .catch((error) => console.log("Error during API call ", error));

// const promise = new Promise((resolve, reject) => {
//   if (true) {
//     resolve("Promise Executed");
//   } else {
//     reject("Promise rejected");
//   }
// });

// const promise2 = new Promise((res, rej) => {
//   setTimeout(res, 100, "HII");
// });

// const promise3 = new Promise((res, rej) => {
//   setTimeout(res, 1000, "HII 2222");
// });

// const promise4 = new Promise((res, rej) => {
//   setTimeout(res, 3000, "Hellooooo");
// });

// Promise.all([promise, promise2, promise3, promise4])
//   .then(value => console.log(value))

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((response) => {
//     console.log("data response: ", response);

//     if (!response.ok) {
//       throw new Error("Network response was not OK!");
//     }

//     return response.json();
//   })
//   .then((data) => console.log("data received: ", data))
//   .catch((error) => console.log("Error during API call ", error));

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((response) => response.json())
//   .then((data) => console.log("data received: ", data))
//   .catch((error) => console.log("Error during API call ", error));

// async function fetchUsers() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   const data = await res.json();
//   console.log("ress", data);
// }

// fetchUsers();

// const urls = [
//   "https://jsonplaceholder.typicode.com/users",
//   "https://jsonplaceholder.typicode.com/post",
//   "https://jsonplaceholder.typicode.com/albums",
// ];

// const getData = async function () {
//   try {
//     const [users, posts, albums] = await Promise.all(
//       urls.map((url) =>
//         fetch(url).then((resp) => {
//           console.log(resp);

//           if (!resp.ok) {
//             throw new Error("Unexpected error occur!");
//           }

//           return resp.json();
//         })
//       )
//     );

//     console.log("users: ", users);
//     console.log("Posts: ", posts);
//     console.log("albums: ", albums);
//   } catch (error) {
//     console.log("oops something went wrong!", error);
//   }
// };

// Promise.all(
//   urls.map((url) => {
//     return fetch(url).then((resp) => resp.json());
//   })
// )
//   .then((result) => {
//     console.log(result[0]);
//     console.log(result[1]);
//     console.log(result[2]);
//   })
//   .catch("errorrrrr!");

// const getData2 = async function () {
//   const arrayOfPromises = urls.map((url) => fetch(url));
//   for await (let request of arrayOfPromises) {
//     const data = await request.json();
//     console.log(data);
//   }
// };

// getData();

// const promiseOne = new Promise((res, rej) => setTimeout(res, 3000));

// const promiseTwo = new Promise((a, b) => setTimeout(b, 3000));

// Promise.allSettled([promiseOne, promiseTwo]).catch((e) =>
//   console.log("something went wrong", e)
// );


// sequencial
// parallel
// race