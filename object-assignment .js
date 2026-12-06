// 1. Create an object for a car with brand, model, and price (Object Literals)
const car = {
  brand: "Tata",
  model: "Nexon",
  price: "1200000",
};
console.log("1. Car Object:", car);

// 2. Add a new property called color to the car object (Adding Properties)
car.color = "white";
console.log("2. Car with color:", car);

// 3. Create an employee object with nested address information (Nested Objects)
const employee = {
  id: 101,
  name: "Aarav Sharma",
  role: "Frontend Developer",
  address: {
    street: "12 MG Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
  },
};
console.log("3. Employee Object:", employee);

// 4. Access the employee's city and state (Property Access)
console.log(
  `4. Employee Location: ${employee.address.city}, ${employee.address.state}`
);

// 5. Create an array containing 5 student objects (Arrays of Objects)
const students = [
  { id: 1, name: "Ananya", age: 20, marks: 88 },
  { id: 2, name: "Rohan", age: 21, marks: 74 },
  { id: 3, name: "Priya", age: 19, marks: 92 },
  { id: 4, name: "Vikram", age: 22, marks: 65 },
  { id: 5, name: "Neha", age: 20, marks: 85 },
];
console.log("5. Students Array:", students);

// 6. Print all student names using forEach() (Iteration)
console.log("6. Student Names:");
students.forEach((student) => {
  console.log(student.name);
});

// 7. Find students whose marks are greater than 80 (filter())
const topScorers = students.filter((student) => student.marks > 80);
console.log("7. Students with marks > 80:", topScorers);

// 8. Safely access a missing employee property without generating a TypeError (Optional Chaining)
const departmentName = employee.department?.name;
console.log("8. Employee department:", departmentName); // Outputs: undefined

// 9. Extract name and age from an object (Object Destructuring)
const person = { name:"Ash", age : 21, occupation :"Designer"};
const { name, age } = person;
console.log(`9. Destructured Object -> Name: ${name}, Age: ${age}`);

// 10. Extract the first two values from an array (Array Destructuring)
const [firstStudent, secondStudent] = students;
console.log("10. Destructured Array (First Two):", firstStudent, secondStudent);
