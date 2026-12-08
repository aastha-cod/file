// ==========================================
// CHALLENGE - STUDENT MANAGEMENT SYSTEM
// ==========================================


console.log("\n=== STUDENT MANAGEMENT SYSTEM ===");

const studentDatabase = [
  { id: "S101", name: "Shraddha gupta", age: 20, course: "Computer Science", marks: 91 },
  { id: "S102", name: "Sanju gupta", age: 21, course: "Data Science", marks: 78 },
  { id: "S103", name: "shreyansh gupta ", age: 19, course: "Cybersecurity", marks: 84 },
  { id: "S104", name: "Devansh kasoudhan", age: 22, course: "AI & ML", marks: 95 },
];

// 1. Display all student details
console.log("\nAll Student Details:");
console.table(studentDatabase);

// 2. Display only student names
const allNames = studentDatabase.map((s) => s.name);
console.log("Student Names:", allNames.join(", "));

// 3. Find students who scored more than 80
const highAchievers = studentDatabase.filter((s) => s.marks > 80);
console.log("Students Scoring > 80:", highAchievers);

// 4. Find a student using their ID
function findStudentById(studentId) {
  return studentDatabase.find((s) => s.id === studentId);
}
const searchedStudent = findStudentById("S103");
console.log("Search Result for ID S103:", searchedStudent);

// 5. Extract the name and marks using destructuring
console.log("\nStudent Names & Marks (via Destructuring):");
studentDatabase.forEach(({ name, marks }) => {
  console.log(`- ${name}: ${marks} marks`);
});
