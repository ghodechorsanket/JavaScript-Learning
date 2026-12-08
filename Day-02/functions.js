function add(a, b) { return a + b; }
const subtract = function (a, b) { return a - b; };
const square = n => n * n;
function greet(name = "Guest") { return "Hello " + name; }
function total(...numbers) {
    let sum = 0;
    for (const num of numbers) sum += num;
    return sum;
}
function validatePassword(password) {
    if (typeof password !== "string") return false;
    return password.length >= 8;
}
console.log(add(10, 20), subtract(20, 10), square(5));
console.log(greet(), total(10, 20, 30), validatePassword("abc12345"));
