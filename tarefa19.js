const prompt = require("prompt-sync")();

// Sorteia um número inteiro entre 1 e 100
const numeroSorteado = Math.floor(Math.random() * 100) + 1;

let tentativa;
let historico = [];
let quantidadeTentativas = 0;

do {
    tentativa = Number(prompt("Digite um número entre 1 e 100: "));

    if (isNaN(tentativa) || tentativa < 1 || tentativa > 100) {
        console.log("Digite um número válido entre 1 e 100.");
        continue;
    }

    historico.push(tentativa);
    quantidadeTentativas++;

    if (tentativa < numeroSorteado) {
        console.log("O número sorteado é maior.");
    } else if (tentativa > numeroSorteado) {
        console.log("O número sorteado é menor.");
    } else {
        console.log("Parabéns! Você acertou!");
    }

} while (tentativa !== numeroSorteado);

console.log("\n=== RESULTADO ===");
console.log(`Número sorteado: ${numeroSorteado}`);
console.log(`Quantidade de tentativas: ${quantidadeTentativas}`);

console.log("\nHistórico de tentativas:");
for (let i = 0; i < historico.length; i++) {
    console.log(`${i + 1}ª tentativa: ${historico[i]}`);
}