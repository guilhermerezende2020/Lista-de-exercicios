let quantiaImpares = 76
let imparesContados = 0
let num = 1
let res = ""

while (imparesContados < quantiaImpares) {
    if (num % 2 !== 0) {
        res += num + " "
        imparesContados++
    }
    num++
}
console.log(res)