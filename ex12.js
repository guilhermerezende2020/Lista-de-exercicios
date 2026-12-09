const readline = require("readline-sync")

console.log('Informe os números: ')

let maior = null
let menor = null

while (true) {
    const numero = parseInt(readline.question('> '), 10)

    if (numero === 0) {
        break
    }

    if (maior === null || numero > maior) {
        maior = numero
    }

    if (menor === null || numero < menor) {
        menor = numero
    }
}

console.log(`O maior número é: ${maior ?? 0}`)
console.log(`O menor número é: ${menor ?? 0}`)