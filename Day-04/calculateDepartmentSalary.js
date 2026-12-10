const employees = [
    { name: "Rahul", salary: 30000, department: "IT" },
    { name: "Amit", salary: 25000, department: "HR" },
    { name: "Priya", salary: 40000, department: "IT" },
    { name: "Neha", salary: 35000, department: "HR" },
    { name: "Rohan", salary: 50000, department: "IT" }
];

function calculateDepartmentSalary(employees, department){

    const filEmp = employees.filter(emp => emp.department === department);

    const total = filEmp.reduce((acc, curr) => acc + curr.salary, 0);

    return total;

}

console.log(calculateDepartmentSalary(employees, "IT"));
// 120000

console.log(calculateDepartmentSalary(employees, "HR"));
// 60000

console.log(calculateDepartmentSalary(employees, "Sales"));
// 0