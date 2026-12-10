
const products = {
    laptop: 50000,
    mobile: 20000,
    keyboard: 2000,
    mouse: 1000,
    headphones: 3000
};

function findAffordableProducts(products, budget){
    
    const getProd = Object.entries(products).filter(([, price]) => price <= budget);

    const getName = getProd.map(([name]) => name);

    return getName ;

}

console.log(findAffordableProducts(products, 3000));

// ["keyboard", "mouse", "headphones"]