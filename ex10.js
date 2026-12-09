const n1 = 11
const n2 = 2

let quociente = 0
let res = n1
while (res >= n2) {
    res -= n2
    quociente++
}

console.log(`Valores de a / b: ${n1} e ${n2}`)
console.log(`${n1} / ${n2} = ${quociente}`)
console.log(`${n1} % ${n2} = ${res}`)