// ASSIGNMENT 2:
// Student Performance Dashboard

// Test Data:
const students = [
  { id: 1, name: "Ravi", marks: 78 },
  { id: 2, name: "Anjali", marks: 92 },
  { id: 3, name: "Kiran", marks: 35 },
  { id: 4, name: "Sneha", marks: 88 },
  { id: 5, name: "Arjun", marks: 40 }
];

// 1. filter() students who passed (marks ≥ 40)
let passedStudents = students.filter(element => element.marks >= 40);
console.log("Passed Students:", passedStudents);

/* 2. map() to add a grade field
      ≥90 → A
      ≥75 → B
      ≥60 → C
      else → D
*/
let result = students.map((element) => {
  if (element.marks >= 90) return { ...element, grade: 'A' };
  else if (element.marks >= 75) return { ...element, grade: 'B' };
  else if (element.marks >= 60) return { ...element, grade: 'C' };
  else return { ...element, grade: 'D' };
});
console.log("Students with Grades:", result);

// 3. reduce() to calculate average marks
let averageMarks = students.reduce((sum, student) => {
  return sum + student.marks;
}, 0) / students.length;

console.log("Average Marks:", averageMarks);

// 4. find() the student who scored 92
let student92 = students.find(student => student.marks === 92);
console.log("Student who scored 92:", student92);

// 5. findIndex() of student "Kiran"
let kiranIndex = students.findIndex(student => student.name === "Kiran");
console.log("Index of Kiran:", kiranIndex);