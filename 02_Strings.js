let userName = "Satyam Vishwakarma"

const game = new String("Satyam Vishwakarma")
console.log(game)

//For find the Character at with the index
console.log(game.charAt(0))
console.log(game.charAt(1))
console.log(game.charAt(2))
console.log(game.charAt(3))
console.log(game.charAt(4))
console.log(game.charAt(5))
console.log(game.charAt(6))
console.log(game.charAt(7))
console.log(game.charAt(8))
console.log(game.charAt(9))
console.log(game.charAt(10))
console.log(game.charAt(11))
console.log(game.charAt(12))
console.log(game.charAt(13))

//To Convert the String in Uppercase and Lowercase
console.log(game.toUpperCase())
console.log(game.toLowerCase())

//To split also (in this enter the split by)
console.log(game.split(" "))

//Length of String
console.log(game.length)
console.log(game.bold())

//Add another string to the existing string
console.log(game.concat(" is a Good Boy"))
console.log(game)//Do not change the existing string

//Find the index of the string
console.log(game.indexOf("Vishwakarma"))

//Replace the current string with another
console.log(game.replace("Vishwakarma", "Hacker"))
console.log(game)//Do not change the existing string

//Select the specific part of the string and print it
console.log(game.slice(0, 5))
let name = "Raate"
console.log(name.slice(-5, 0))

// Locale-specific conversion
console.log(game.toLocaleLowerCase())