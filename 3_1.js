//Assignment 1: Daily Temperature Analyzer
//Scenario : You are analyzing daily temperatures recorded by a weather app.

//Test data:
const temperatures = [32, 35, 28, 40, 38, 30, 42];


//    1. filter() temperatures above 35
let temp = temperatures.filter(element => element>35);
console.log("Temperatures above 35:",temp);

//    2. map() to convert all temperatures from Celsius → Fahrenheit
let fah = temperatures.map(element => element + 32);
console.log("Temperatures in Fahrenheit:",fah);

//    3. reduce() to calculate average temperature
let avG = temperatures.reduce((Acc,element) => Acc + element)/5;
console.log("Average Temperature:",avG);

//    4. find() first temperature above 40
let findd = temperatures.find(element => element > 40);
console.log("temeprature eater than 40",findd);

//    5. findIndex() of temperature 28 */
let fin = temperatures.findIndex(element => element ===28);
console.log("index of 28 temperature:",fin); 