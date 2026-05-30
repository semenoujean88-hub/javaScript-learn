
// console.log(typeof(firstName))
// console.log(typeof(LastName))
// console.log(typeof(contry))
// console.log(typeof(city))
// console.log(typeof(ismarried))
// console.log(typeof(age))

// 2

// console.log(10 == 10)

// 3

// console.log(parseInt("9.8") == 10)

// let now = new Date()
// console.log(now.getFullYear())
// console.log(now.getMonth()+ 1)
// console.log(now.getDate())
// console.log(now.getHours())
// console.log(now.getMinutes())


// const dateSpecifique = new Date(2026, 0, 1)
// console.log(Math.floor(dateSpecifique.getTime()/1000))

 
// EXERCICE 2

// 1

// let base = prompt("Enter base")
// let hauteur= prompt("Enter  height")

// let area = 0.5 * parseFloat(base) * parseFloat(hauteur)

// console.log("The area of the triangle is ",area)

// 2

// let a = prompt('Enter side a: ')
// let b = prompt('Enter side b: ')
// let c = prompt('Enter side c: ')

// const perimetre = parseFloat(a)+parseFloat(b)+parseFloat(c)
// console.log("The perimeter of the triangle is ",perimetre)


// 3

// 4

// let rayon = prompt('Entrer le rayon: ')
// const pi = 3.14
// area = pi * parseFloat(rayon* rayon)
// circumference = 2* pi * parseFloat(rayon)


// console.log("l'aire du cercle ",area)
// console.log("la circonférence du cercle: ", circumference)

// 6


// let y1 = 2
// let y2 = 10
// let x1= 2
// let x2 = 6
 
// const M = (y2 - y1)/(x2 - x1)

// console.log("la pente fait : ",M)

// 8

// let x = prompt("Entrer la valeur de x : ")
// const X = parseInt(x)
// y = Math.pow(X,2) + 6*X + 9
// console.log(y)
// for(let i =-20; i<= 10; i++){
//     y = Math.pow(i,2) + 6*i + 9
//     if (y === 0){
//         console.log(`pour X=${i}, y =${y}`)
//         break
//     }

// }

// 9
// hours = prompt("Enter hours: ")
// rate = prompt("Enter rate per hour: ")
// earn = parseInt(hours)*parseInt(rate)
// console.log(`Your weekly earning is ${earn}`)

// 10

const nom = "Kpedenou"
const prenom = "John"

nom.length>7 ?
    console.log("Mon nom est long"): console.log("mon nom est court")

    //11
let firstName = 'Asabeneh'
let lastName = 'Yetayeh'
if (firstName.length > lastName.length){
    console.log(`your first name ${firstName} is longer than your family name ${lastName}`)
}

// 12
// Déclaration des variables avec les valeurs initiales
// let myAge = 250
// let yourAge = 25
// let ageDifference = myAge - yourAge
// console.log(`I am ${ageDifference} years older than you.`)


// 13

// let birthYear = parseInt(prompt("Enter birth year:"));
// let currentYear = new Date().getFullYear();
// let age = currentYear - birthYear;

// if (age >= 18) {
//     console.log(`You are ${age}. You are old enough to drive.`)
// } else {
//     let yearsToWait = 18 - age
//     console.log(`You are ${age}. You will be allowed to drive after ${yearsToWait} year(s).`)
// }

// 14

// let years = parseInt(prompt("Enter number of years you live:"))
// let seconds = years * 365 * 24 * 3600
// console.log(`You lived ${seconds} seconds.`)

// 15


// const now = new Date()

// const year = now.getFullYear()
// const month = String(now.getMonth() + 1)
// const day = String(now.getDate())
// const hours = String(now.getHours())
// const minutes = String(now.getMinutes())

// const format1 = `${year}-${month}-${day} ${hours}:${minutes}`
// const format2 = `${day}-${month}-${year} ${hours}:${minutes}`
// const format3 = `${day}/${month}/${year} ${hours}:${minutes}`

// console.log(`AAAA-MM-JJ HH:mm : ${format1}`)
// console.log(`JJ-MM-AAAA HH:mm : ${format2}`)
// console.log(`JJ/MM/AAAA HH:mm : ${format3}`)

// EXERCICE 3
const now = new Date()

const year = now.getFullYear()
const month = String(now.getMonth() + 1)
const day = String(now.getDate())
const hours = String(now.getHours())
const minutes = String(now.getMinutes())

console.log(`${year}-${month}-${day} ${hours}:${minutes}`)



