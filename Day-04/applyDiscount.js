const products = {
    laptop: 50000,
    mobile: 20000,
    keyboard: 2000,
    mouse: 1000
};

function applyDiscount(products, discount){

    const disPrice = Object.entries(products)

    const disProd = disPrice.map(([name , price]) => [name , price - price * (discount / 100) ])

    return Object.fromEntries(disProd);
}

console.log(applyDiscount(products, 10));

// {
//     laptop: 45000,
//     mobile: 18000,
//     keyboard: 1800,
//     mouse: 900
// }