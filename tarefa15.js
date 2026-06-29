const prompt = require("prompt-sync")();

let N = Number(prompt("Digite um número inteiro positivo: "));
let quantidadePrimos = 0;

console.log(`Números primos entre 2 e ${N}:`);

for (let i = 2; i <= N; i++) {
    let ehPrimo = true;

    for (let j = 2; j < i; j++) {
        if (i % j === 0) {
            ehPrimo = false;
            break;
        }
    }

    if (ehPrimo) {
        console.log(i);
        quantidadePrimos++;
    }
}

console.log(`Quantidade total de primos encontrados: ${quantidadePrimos}`);