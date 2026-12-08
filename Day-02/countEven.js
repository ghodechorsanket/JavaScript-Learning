// Reconstructed from the user's Day 02 practice.
function countEven(arr) {
    let count = 0;
    for (const x of arr) {
        if (x % 2 === 0) {
            count++;
        }
    }
    return count;
}
console.log(countEven([10, 13, 20, 25, 30, 33]));
