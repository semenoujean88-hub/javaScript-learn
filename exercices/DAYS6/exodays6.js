// for(let i = 0; i<=10; i++){
//     console.log(i)
// }
// x =0

// while(x<=10){
//     x+=1
//     console.log(x)
// }

// for (let i = 10; i >= 0; i--) {
//     console.log(i);
// }

// let n = 10; // example value' 

// for (let i = 0; i <= n; i++) {
//     console.log(i);
// }

// for (let i = 1; i <= 7; i++) {
//     console.log('#'.repeat(i));
// }


// for(let i=0; i<=10; i++){ 
//      console.log(`${i} x ${i} = ${i * i}`)
// }

// for (let i=0; i<=10; i++){
//     console.log(`${i} ${i*i} ${Math.pow(i,3)}`)
// }

// let sumood =0
// let sumeven = 0
// for(let i =0; i<=100; i++){
//     if (i%2==0){
//         console.log(i)
//         sumeven +=i
        
//     }else{
//         console.log(i)
//         sumood +=i
//     }
// }
// console.log(`The sum of all even from 0 to 100 is ${sumeven}`)
// console.log(`And the sum of all odds from 0 to 100 is ${sumood}`)
// let pairImpair = [sumeven,sumood]
// console.log(pairImpair)

// let ram = []
// for(let i = 0; i<5; i++){
//     ram.push(Math.floor(Math.random()*100)+1)
// }
// console.log(ram)

// let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
// let ramdomid = ''
// for(let i=0; i <6; i++){
//     ramdomid += caracteres[Math.floor(Math.random()*caracteres.length)]

// }
// console.log(ramdomid)

function generateramid(longeur){

    let caracteres = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = ""
    for(let i=0; i<=longeur; i++){
        result +=caracteres[Math.floor(Math.random()*caracteres.length)]
    }

    return result
}

longeur = parseInt(prompt(`Entrez la longueur de l'id voulu :  `))
console.log(generateramid(longeur))
