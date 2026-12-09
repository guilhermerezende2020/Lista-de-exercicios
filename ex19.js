const readline = require('readline-sync')

const num = Number(readline.question('Informe o número: '))

let ePrimo = num > 1

for (let i = 2; i < num; i++) {
    if (num % i === 0) {
        ePrimo = false
        break
    }
}

const resposta = ePrimo ? 'É Primo!' : 'Não é Primo!'
console.log(`Resposta : ${resposta}`)