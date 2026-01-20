//ASSIGNMENT 1:

//You are building a shopping cart summary for an e-commerce website.

//Test Data :
const cart = [
  { id: 101, name: "Laptop", price: 60000, quantity: 1, inStock: true },
  { id: 102, name: "Mouse", price: 800, quantity: 2, inStock: true },
  { id: 103, name: "Keyboard", price: 1500, quantity: 1, inStock: false },
  { id: 104, name: "Monitor", price: 12000, quantity: 1, inStock: true }
];



//Use filter() to get only inStock products

let instock = cart.filter(element => element.inStock===true);
console.log(instock);

//Use map() to create a new array with:  { name, totalPrice }

let totalprice = cart.map(element => ({ name: element.name, totalPrice: element.price * element.quantity }));
console.log(totalprice);

//Use reduce() to calculate grand total cart value

let andtotal = cart.reduce((acc,element) => acc + (element.price))
console.log(andtotal);

//Use find() to get details of "Mouse"

let findd = cart.find(element => element.name === "Mouse");
console.log(findd);

//Use findIndex() to find the position of "Keyboard" */

let finddd = cart.findIndex(element => element.name ==="Keyboard");
console.log(finddd);