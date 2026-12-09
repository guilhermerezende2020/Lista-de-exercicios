const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

const ultimoNum = num % 10
let primeiroNum = num

for (; primeiroNum >= 10; primeiroNum = Math.trunc(primeiroNum / 10)) {
}

console.log(`O Primeiro número é: ${primeiroNum}`)
console.log(`O Último número é: ${ultimoNum}`)