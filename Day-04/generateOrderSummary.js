const orders = [
    { id: 1, amount: 500, status: "completed" },
    { id: 2, amount: 1200, status: "pending" },
    { id: 3, amount: 800, status: "completed" },
    { id: 4, amount: 300, status: "cancelled" },
    { id: 5, amount: 1500, status: "completed" }
];


function generateOrderSummary(orders) {
    
    const comOrd = orders.filter(sta => sta.status === "completed");
    const penOrd = orders.filter(sta => sta.status === "pending");
    const canOrd = orders.filter(sta => sta.status === "cancelled");

    const revenue = comOrd.reduce((acc , curr) => acc + curr.amount , 0) ;

    const totalOrd = orders.length;
    const comTotal = comOrd.length;
    const penTotal = penOrd.length;
    const canTotal = canOrd.length;


    return {
        totalOrders: totalOrd,
        completedOrders: comTotal,
        pendingOrders: penTotal,
        cancelledOrders: canTotal,
        totalRevenue: revenue
    }; 

}

console.log(generateOrderSummary(orders));

// {
//     totalOrders: 5,
//     completedOrders: 3,
//     pendingOrders: 1,
//     cancelledOrders: 1,
//     totalRevenue: 2800
// }