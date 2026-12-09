const readline = require("readline-sync")

console.log('Informe os números: ')

let soma = 0
let quantidade = 0

while (true) {
    const numero = parseInt(readline.question("> "), 10)

    if (numero === 0) {
        break
    }

    soma += numero
    quantidade++
}

const media = quantidade > 0 ? soma / quantidade : 0

console.log(`Soma: ${soma}`)
console.log(`Média: ${media}`)