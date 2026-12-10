
const products = {
    laptop: 50000,
    mobile: 20000,
    keyboard: 2000,
    mouse: 1000
};
function calculateTotal(products){
 return Object.values(products).reduce((acc , curr) => acc + curr , 0); 
}

console.log(calculateTotal(products));