const readline = require('readline-sync')

const serial = Number(readline.question('Informe o número serial (11 digitos): '))

const digitoInformado = serial % 10
let base = Math.trunc(serial / 10)

let soma = 0

while (base > 10) {
    const digito = base % 10
    soma += digito
    base = Math.trunc(base / 10)
}

const verificadorCalculado = soma % 10

if (verificadorCalculado === digitoInformado) {
    console.log('Número serial válido!')
} else {
    console.log(`Número serial inválido! Esperado: ${verificadorCalculado}, Informado: ${digitoInformado}`)
}