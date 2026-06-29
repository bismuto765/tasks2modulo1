const prompt = require("prompt-sync")();

let numero = Number(prompt.question("Digite um numero inteiro positivo: "));

let quantidadeDigitos = 0;

if (numero === 0) {
    quantidadeDigitos = 1;
} else {
    while (numero > 0) {
        quantidadeDigitos++;
        numero = Math.floor(numero / 10);
    }
}

console.log(`O numero possui ${quantidadeDigitos} digito(s).`);