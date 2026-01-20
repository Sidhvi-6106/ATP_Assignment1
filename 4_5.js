//ASSIGNMENT 5: 

//Bank Transaction Analyzer

//You are building a bank statement summary.

//Test data:

/*Tasks:
    1. filter() all credit transactions
    2. map() to extract only transaction amounts
    3. reduce() to calculate final account balance
    4. find() the first debit transaction
    5. findIndex() of transaction with amount 10000 */

// Hands-on 5
const transactions = [
  { id: 1, type: "credit", amount: 5000 },
  { id: 2, type: "debit", amount: 2000 },
  { id: 3, type: "credit", amount: 10000 },
  { id: 4, type: "debit", amount: 3000 }
];
//    1. filter() all credit transactions
const creditTransactions = transactions.filter(t => t.type === "credit");
console.log(creditTransactions);

//    2. map() to extract only transaction amounts
const amounts = transactions.map(t => t.amount);
console.log(amounts);

//  3. reduce() to calculate final account balance
const finalBalance = transactions.reduce((balance, t) => {
  return t.type === "credit" ? balance + t.amount : balance - t.amount;
}, 0);

console.log(finalBalance);

//    4. find() the first debit transaction
const firstDebit = transactions.find(t => t.type === "debit");
console.log(firstDebit);

//    5. findIndex() of transaction with amount 10000 */
const index = transactions.findIndex(t => t.amount === 10000);
console.log(index);