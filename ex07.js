const x = 17
let s = 0
const t = []

for (let i = 1; i <= x; i++) {
    s += i
    t.push(i)
}

console.log(`${t.join(" + ")} = ${s}`)