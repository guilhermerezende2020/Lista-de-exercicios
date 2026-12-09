const n = 5
let fatorial = 1
const fatores = []

for (let i = 1; i <= n; i++) {
    fatorial *= i
    fatores.push(i)
}

console.log(`${n}! = ${fatores.join(" x ")} = ${fatorial}`)