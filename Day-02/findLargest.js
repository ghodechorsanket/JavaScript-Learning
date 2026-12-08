// Reconstructed from the user's corrected Day 02 practice.
function findLargest(arr) {
    if (arr.length === 0) {
        return null;
    }
    let largestNum = arr[0];
    for (const x of arr) {
        if (x > largestNum) {
            largestNum = x;
        }
    }
    return largestNum;
}
console.log(findLargest([10, 50, 20, 80, 30]));
