function calculateBill(prices, discount, budget) {
    let disPrice = prices.map(pri => pri - ( pri * discount /100));

    let filter = disPrice.filter(pri => pri <= budget)

    let total = filter.reduce((acc, curr) => acc + curr , 0)

    return total;
}

console.log(calculateBill(
    [100, 200, 500, 750, 1000], 10, 500
));