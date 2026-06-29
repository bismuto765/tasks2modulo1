const prompt = require("prompt-sync")();

let palavra = prompt("Digite uma palavra: ");

let caracteres = [];

for (let i = 0; i < palavra.length; i++) {
    caracteres.push(palavra[i]);
}

let invertida = "";

for (let i = caracteres.length - 1; i >= 0; i--) {
    invertida += caracteres[i];
}

console.log(`Palavra original: ${palavra}`);
console.log(`Palavra invertida: ${invertida}`);

if (palavra.toLowerCase() === invertida.toLowerCase()) {
    console.log("A palavra é um palíndromo.");
} else {
    console.log("A palavra não é um palíndromo.");
}