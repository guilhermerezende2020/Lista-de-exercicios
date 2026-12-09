const readline = require('readline-sync')

const numero = Number(readline.question('Informe o número: '))

let restante = Math.abs(numero)
let invertido = 0

while (restante > 0) {
    const digito = restante % 10
    invertido = invertido * 10 + digito
    restante = Math.trunc(restante / 10)
}

if (numero === invertido) {
    console.log(`> ${numero} = ${invertido}`)
    console.log('> Palíndromo!')
} else {
    console.log(`> ${numero} != ${invertido}`)
    console.log('> Não é palíndromo!')
}