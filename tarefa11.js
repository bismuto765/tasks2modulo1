const prompt = require("prompt-sync")();

let resposta = "sim";

while (resposta.toLowerCase() === "sim") {
    let numero = Number(prompt("Digite um número para ver a tabuada:"));

    console.log(`\nTabuada do ${numero}:`);

    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }

    resposta = prompt("Deseja ver outra tabuada? (sim/não)");
}

console.log("Programa encerrado.");