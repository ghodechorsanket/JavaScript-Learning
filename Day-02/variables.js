const user = { name: "Sanket", age: 21 };
user.age = 22; // const prevents reassignment, not object mutation.
let counter = 0;
counter++;
console.log(user, counter);
