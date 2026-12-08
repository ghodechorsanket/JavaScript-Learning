const arr = [10, 20, 30];
for (let i = 0; i < arr.length; i++) console.log(arr[i]);
let i = 0;
while (i < arr.length) { console.log(arr[i]); i++; }
let j = 0;
do { console.log(j); j++; } while (j < 3);
for (const value of arr) console.log(value);
const user = { name: "Sanket", age: 21 };
for (const key in user) console.log(key, user[key]);
