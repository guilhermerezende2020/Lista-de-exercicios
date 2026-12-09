const readline = require("readline-sync")

let x = parseInt(readline.question('Informe o número: '), 10)

while (x !== 0) {
    const d = x % 10
    console.log(d)
    x = Math.trunc(x / 10)
}