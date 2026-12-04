let n = 1234567890
let f = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

while (n > 0) {
    f[n % 10]++
    n = Math.floor(n / 10)
}

for (let i = 0; i < 10; i++) {
    console.log(`Frequência de ${i}: ${f[i]}`)
}