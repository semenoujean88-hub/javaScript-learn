let tableau = []

let element = ["jez", "defc", 5, "zed", 6]

console.log(element.length)
console.log(element[0], element[2], element[4])

let itCompanie =["Google", "Microsoft", "Apple","IBM", "Oracle", "Amazon"]

console.log(itCompanie)
console.log(itCompanie.length)
console.log(itCompanie[0],itCompanie[(itCompanie.length/2)],itCompanie[itCompanie.length -1])
console.log(itCompanie.toString())



// EXERCICE 3

const ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24]

let range = [...ages].sort()
console.log(range)
let min = range[range.length-1]
let max = range[0]

for(let i=0; i<=range.length-1;i++){
    if (min < range[i]){
        min = range[i]

    }
    else if(max>range[i]){
        max = rannge[i]
    }
    else{
        continue
    }
}
console.log(`l'age minimal du tableau est ${min} ans`)
console.log(`l'age maximal du tableau est ${max} ans`)

let median = ((range.length-1/2)+((range.length-1/2)+1))/2

console.log(`l'age médiane est : ${median}`)

let sum = 0
for(let i=0; i<range.length-1;i++){
    sum +=range[i]
}

let average_age = sum/(range.length)
console.log(`l'age moyen fait : ${average_age}`)