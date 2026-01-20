//Assignment 2: Online Course Name Processor

//Scenario : You are preparing a course list for display on a website.

//Test data:
const courses = ["javascript", "react", "node", "mongodb", "express"];

//    1. filter() courses with name length > 5
let course = courses.filter(element => element.length > 5)
console.log(course);

//2. map() to convert course names to uppercase
let co = courses.map(element => element.toUpperCase())
console.log(co);

//3. reduce() to generate a single string:
//            "JAVASCRIPT | REACT | NODE | MONGODB | EXPRESS"
let c =  co.reduce((acc,element) => acc + "|" + element);
console.log(c);

//    4. find() the course "react"
let finddd = courses.find(element => element === 'react');
console.log(finddd);

//    5. findIndex() of "node"*/
let f = courses.findIndex(element => element==="node")
console.log(f);