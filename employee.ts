// 1. Create the Employee interface
interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  email?: string;               // Optional property
  readonly employeeCode: number; // Readonly property
}

// 2. Create an array containing at least five employees
const employees: Employee[] = [
  {
    id: 1,
    name: "Aarav Sharma",
    department: "Engineering",
    salary: 65000,
    email: "aarav.sharma@company.com",
    employeeCode: 1001,
  },
  {
    id: 2,
    name: "Priya Verma",
    department: "HR",
    salary: 38000,
    employeeCode: 1002, // email is omitted to demonstrate optional property
  },
  {
    id: 3,
    name: "Rohan Das",
    department: "Marketing",
    salary: 45000,
    email: "rohan.das@company.com",
    employeeCode: 1003,
  },
  {
    id: 4,
    name: "Neha Gupta",
    department: "Finance",
    salary: 52000,
    email: "neha.gupta@company.com",
    employeeCode: 1004,
  },
  {
    id: 5,
    name: "Vikram Singh",
    department: "Support",
    salary: 32000,
    employeeCode: 1005,
  },
];

// 3. Display all employee details using a loop
console.log("=== ALL EMPLOYEE DETAILS ===");
for (const emp of employees) {
  console.log(
    `ID: ${emp.id} | Code: ${emp.employeeCode} | Name: ${emp.name} | Dept: ${emp.department} | Salary: ₹${emp.salary} | Email: ${emp.email ?? "Not Provided"}`
  );
}

// 4. Display employees whose salary is greater than ₹40,000
console.log("\n=== EMPLOYEES WITH SALARY > ₹40,000 ===");
const highEarners = employees.filter((emp) => emp.salary > 40000);

for (const emp of highEarners) {
  console.log(`${emp.name} (${emp.department}) - ₹${emp.salary}`);
}
