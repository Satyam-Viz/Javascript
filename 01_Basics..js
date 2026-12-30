let a = 10 //Can be Changed can be access globally
const b = 20 //Cannot be Changed can be access globally

console.log(a, b)
var Sum = a + b //It can be changed but have a specific scope and can be access globally     
console.log(Sum)
console.table([typeof(a), typeof(b), typeof(Sum)]) 


// //Declaration of constant
// const accountId = 1234

// //Declaration of Variable
// var accountName = "Satyam Vishwakarma"
// let accountPassword = "56sa65"
// let account = true

// let n = null
// let m;
// //Output of Declaration
// console.log(accountId, accountName, accountPassword, n, m)

// //Prints a tabular for of Declaration
// console.table([accountId, accountName, accountPassword, account])

// //Prints a table in which Datatype for is Written
// console.table([typeof(accountId), typeof(accountName), typeof(accountPassword), typeof(account), typeof(n), typeof(m)])