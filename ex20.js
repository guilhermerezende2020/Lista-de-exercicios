const readline = require('readline-sync')

const n  = Number(readline.question('Informe o n (n >= 3): '))

let anterior2 = 1
let anterior1 = 1
let atual = 0

for (let i = 3; i <= n; i++) {
    atual = anterior1 + anterior2
    anterior2 = anterior1
    anterior1 = atual
}

console.log(`O ${n}º termo de Fibonacci é: ${atual}`)