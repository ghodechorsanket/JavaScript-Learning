const examples = ["chai", 21, true, undefined, null, 123n, Symbol("id"), {}, [], function () {}];
for (const value of examples) {
    console.log(typeof value);
}
console.log(Array.isArray([])); // true
// typeof null is "object", despite null being a primitive.
