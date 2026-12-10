const readline = require('readline-sync')

let candidato1 = 0
let candidato2 = 0
let candidato3 = 0
let candidato4 = 0
let nulo = 0
let votoEmBranco = 0
let voto

do {
    voto = Number(readline.question('Informe seu voto: '))

    if (voto === 1){
        candidato1++
    } else if (voto === 2){
        candidato2++
    } else if (voto === 3){
        candidato3++        
    } else if (voto === 4){
        candidato4++
    } else if (voto === 5){
        nulo++
    } else if (voto === 6){
        votoEmBranco++
    }
} while (voto !== 0)

let maisVotado = 1
let maiorTotal = candidato1

if (candidato2 > maiorTotal) {
    maiorTotal = candidato2
    maisVotado = 2
}    
if (candidato3 > maiorTotal) {
    maiorTotal = candidato3
    maisVotado = 3
}
if (candidato4 > maiorTotal) {
    maiorTotal = candidato4
    maisVotado = 4
}

if (maisVotado === 1) {
    candidato1 += votoEmBranco
} else if ( maisVotado === 2) {
    candidato2 += votoEmBranco
} else if (maisVotado === 3) {
    candidato3 += votoEmBranco
} else if (maisVotado === 4) {
    candidato4 += votoEmBranco
}

console.log(`Votos do Candidato 1: ${candidato1}`)
console.log(`Votos do Candidato 2: ${candidato2}`)
console.log(`Votos do Candidato 3: ${candidato3}`)
console.log(`Votos do Candidato 4: ${candidato4}`)
console.log(`Votos nulos: ${nulo}`)
console.log(`Votos em branco: ${votoEmBranco}`)
