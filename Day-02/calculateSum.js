// Reconstructed from the user's Day 02 practice, with const loop variable.
function calculateSum(arr) {
    let sum = 0;
    for (const x of arr) {
        sum += x;
    }
    return sum;
}
console.log(calculateSum([10, 20, 30, 40]));
