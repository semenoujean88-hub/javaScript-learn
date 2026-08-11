// let age = prompt("Enter your age")
// if(age >= 18){
//     console.log("You are old enough to drive.")
// }else if (age< 18){
//     let reste = 18 - age
//     console.log("You are left with", reste,"years to drive.")
// }else{
//     console.log("none")
// }



// let  Myage = prompt("Enter your age")
// let yourAge = prompt("entre his age")


// if (Myage>yourAge){
//     let reste = Myage - yourAge
//     console.log("i'm older than you with", reste, "ans ")
// }else if (Myage < yourAge){
//     let reste = yourAge - Myage
//     console.log("hi is  older than you with," ,reste,"ans ")
// }else if(Myage==yourAge){
//     console.log("equal")
// }

// let a= 4 
// let b =5
// if(a>b){
//     console.log(a,"is greater than ", b)
// }else{
//     console.log(b,"is greater than ", a)

// }
// a>b?console.log(a,"is greater than ", b):console.log(b,"is greater than ", a)


// nbr = prompt("Enter a number: ")
// if (nbr %2==0){
//     console.log(`${nbr} is an even number`)
// }
// else{
//     console.log(`${nbr} is an odd number`)


// }

let score = parseInt(prompt("Entrez le résultat de l'étudiant (0-100) :"));
let note

if (score >= 80 && score <= 100) {
    note = "A"
} else if (score >= 70 && score <= 79) {
    note = "B"
} else if (score >= 60 && score <= 69) {
    note = "C"
} else if (score >= 50 && score <= 59) {
    note = "D"
} else if (score >= 0 && score <= 49) {
    note = "F"
} else {
    note = "Score invalide"
}

console.log(`Score : ${score}  Note : ${note}`)



// exercice 3

let moisSaisi = prompt("Enter a month:");
let mois = moisSaisi.toLowerCase();
let jours;

switch (mois) {
    case "january":
    case "march":
    case "may":
    case "july":
    case "august":
    case "october":
    case "december":
        jours = 31;
        break;
    case "april":
    case "june":
    case "september":
    case "november":
        jours = 30;
        break;
    case "february":
        jours = 28;
        break;
    default:
        jours = "invalid";
}

if (jours !== "invalid") {
    let moisAffichage = moisSaisi.charAt(0).toUpperCase() + moisSaisi.slice(1).toLowerCase();
    console.log(`${moisAffichage} has ${jours} days.`);
} else {
    console.log("Invalid month name.");
}