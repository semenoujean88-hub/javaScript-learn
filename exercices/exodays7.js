// function fullname(){
//     let nom = "jean"
//     let prenom = "john" 
//     const name = `${nom} ${prenom}`
//     return name
// }

// console.log(fullname())


function fullname(firstname, lastname){
    let name = `${firstname} ${lastname}`
    return name 
}

let firstname = "jean"
let lastname = "john"

console.log(fullname(firstname, lastname))

function addNumber(nb1,nb2){
    return nb1 + nb2
}

let nb1 = 34
let nb2 = 45
console.log(addNumber(nb1,nb2))

function areaOfRectangle(length, width){
    return length*width
}
function perimeterOfRectangle(length, width){
    return (2*(length+width))
}
function volumeOfRectPrism(length, width,height){
    return (length*width*height)
}


let longeur= 5
let height =  23

let width = 56

console.log(`l'aire du rectangle est : ${areaOfRectangle(longeur,width)}`)
console.log(`le perimetre du rectangle est : ${perimeterOfRectangle(longeur,width)}`)
console.log(`le volume du rectangle est : ${volumeOfRectPrism(longeur,width,height)}`)

// function calculateBMI(weightKg, heightM) {
//     const bmi = weightKg / (heightM * heightM);
    
//     let category;
//     if (bmi < 18.5) {
//         category = "Underweight";
//     } else if (bmi >= 18.5 && bmi <= 24.9) {
//         category = "Normal weight";
//     } else if (bmi >= 25 && bmi <= 29.9) {
//         category = "Overweight";
//     } else {
//         category = "Obese";
//     }
    
//     return { bmi: Math.floor(bmi,), category: category };
// }

// const result = calculateBMI(70, 1.75);
// console.log(`BMI: ${result.bmi} - ${result.category}`);


// function checkSeason(mois){
//     switch (mois){
//         case 'decembre':
//         case "janvier":
//         case "fevrier":
//             return ' hiver'
        
//         case "mars":
//         case "avrril":
//         case "mais":
//             return "printemps"
//         case "Juin":
//         case 'juillet':
//         case "aout":
//             return été;
//         case "septembre":
//         case "octobre":
//         case "novembre":
//             return "automne"
//         default:
//             console.log("mois invalide")
        

//     }
// }

// let Emois = prompt("veillez entrer le mois ")
// const mois = Emois.toLowerCase()
// console.log(checkSeason(mois))


// function findMax(a,b,c){
//     let find = [a,b,c]
//     return Math.max(...find)

// }

// let a = parseInt(prompt("enter le entier"))
// let b = parseInt(prompt("enter le entier"))
// let c = parseInt(prompt("enter le entier"))

// console.log(findMax(a,b,c))

// EXERCICE 2
// function solveQuadEquation(a,b,c){
//     let delta = (b*b) -4*(a*c)
//     let x1, x2, x
//     if (delta <  0){
//         console.log("pas de solution delta inférieur à zéro")

//     }else if (delta > 0){
//         console.log("solution distinct")
//         x1 = (-b - Math.sqrt(delta))/2*a 
//         x2 = (-b + Math.sqrt(delta))/2*a

//         return [x1,x2]

        
//     }else if(delta==0){
//         return x = -b/(2*a)
//     }


// }

// let a = parseInt(prompt("enter la valeur de a:"))
// let b = parseInt(prompt("enter la valeur de b"))
// let c = parseInt(prompt("enter la valeur de c"))

// console.log(`soit l'équation ${a}x^2 + ${b}x + ${c} = 0`)
// console.log(solveQuadEquation(a,b,c))


function printAray(tableau){
for(let i =0; i<=tableau.length; i++){
    console.log(tableau[i])
}
}

let tableau =['Avocado', 'Tomato', 'Potato','Mango', 'LEMON', 'Carrot']
console.log(printAray(tableau))


function swapValues(x,y){
    let temp = y
    y = x
    x = temp
    return `x = ${x}, y = ${y}`

}

console.log(swapValues(5,3))

function reverseArray(tableau){
    let rev = []
    for(let i =tableau.length-1; (i>=0);i--){
        rev.push(tableau[i])
    }
    return rev

}
console.log(reverseArray([1, 2, 3, 4, 5]))
console.log(reverseArray(['A', 'B', 'C']))

let monTableau = []

function addItem(item) {
    monTableau.push(item)
    return monTableau
}

console.log(addItem("pomme"))
console.log(addItem("banane"))