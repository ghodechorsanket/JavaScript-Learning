function affordableProducts(prices, budget) {
    let aProducts = prices.filter(pri => pri <= budget)

    return aProducts;
}

console.log(affordableProducts(
    [150, 499, 750, 1200, 250, 999], 500
));