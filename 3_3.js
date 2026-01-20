//Assignment 3: Student Marks List
//Scenario : You receive marks from an exam system.

//Test data:
const marks = [78, 92, 35, 88, 40, 67];
//    1. filter() marks ≥ 40 (pass marks)
let pass = marks.filter(element => element>=40);
console.log("pass:",pass.length);

//    2. map() to add 5 grace marks to each student
let ace = marks.map(element => element + 5);
console.log("ace:",ace);

//   3. reduce() to find highest mark
let hi= marks.reduce((acc,element)=> acc > element?acc:element);
console.log("",hi);

//    4. find() first mark below 40
let findd = marks.find(element => element < 40);
console.log("",findd);

// 5. findIndex() of mark 92  */
let finddd = marks.findIndex(element => element===92);
console.log("",finddd);