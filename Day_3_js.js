//tonnage validation
let tonnage = 1000

//using boolean 
console.log(tonnage >= 1000)

//using a single line if statement
let validation = tonnage >= 1000 ? "Tonnage is valid" : "Tonnage is not valid"
console.log(validation)



//Strictness Check
// ======================
let costString  = "5000"
let costNumber = 5000

console.log(costString === costNumber)  //loose equality
// === is safer because it even checks the data types of provide data



//------------------------------
//Day 3 Exercise: Part 3
let dealerName = "John"
let costUgx = 10000

let userData = dealerName.length >= 2 && Number(costUgx) >= 5
console.log(userData)



//------------------------------
//Day 3 Exercise: Part 4
let todayDate = new Date()
let currentYear = todayDate.getFullYear()
let curringMonth = todayDate.getMonth() + 1 // Months are zero-based
let currentDay = todayDate.getDate()

//human readable format
console.log("Sales on: " + currentDay + "/" + curringMonth + "/" + currentYear)
