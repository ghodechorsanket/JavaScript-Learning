const age = 21;
if (age < 18) {
    console.log("Minor");
} else if (age === 18) {
    console.log("Just became an adult");
} else {
    console.log("Adult");
}
console.log(age >= 18 ? "Eligible" : "Not eligible");
const role = "admin";
switch (role) {
    case "admin": console.log("Full access"); break;
    case "user": console.log("Limited access"); break;
    default: console.log("Access denied");
}
const username = "";
if (!username) console.log("Username is required");
