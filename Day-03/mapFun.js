function applyDiscount(prices, discount) {
    
    let disPrice = prices.map(pri => pri - pri * (discount / 100)) 

    return disPrice;
}

console.log(applyDiscount([100, 200, 500, 1000], 10));