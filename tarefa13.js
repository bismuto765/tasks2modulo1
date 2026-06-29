const prompt = require("prompt-sync")();

let n = Number(prompt("Quantos termos da sequência de Fibonacci deseja ver? "));

let a = 1;
let b = 1;

for (let i = 1; i <= n; i++) {
    process.stdout.write(a.toString());

    if (i < n) {
        process.stdout.write(", ");
    }

    let proximo = a + b;
    a = b;
    b = proximo;
}

console.log();