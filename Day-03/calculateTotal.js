function calculateTotal(prices) {
    let total = prices.reduce((acc , curr) => acc + curr , 0);

    return total
}

console.log(calculateTotal([499, 250, 999, 150]));