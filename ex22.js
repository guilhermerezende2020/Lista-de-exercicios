const readline = require('readline-sync')

const caractere = readline.question('Caractere: ')
const largura = Number(readline.question('Largura: '))
const altura = Number(readline.question('Altura: '))

for (let linhaAtual = 0; linhaAtual < altura; linhaAtual++) {
    let linha = ''

    for (let coluna = 0; coluna < largura; coluna++) {
        linha += caractere
    }

    console.log(linha)
}