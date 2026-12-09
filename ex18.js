const readline = require('readline-sync')

const n = Number(readline.question('Informe um número: '), 10)

let soma = 0
let impar = 1

for (let i = 1; i <= n; i++) {
    soma += impar
    impar += 2
}

console.log(`O quadrado de ${n} é: ${soma}`)