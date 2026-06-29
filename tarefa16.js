const prompt = require("prompt-sync")();

let alunos = [];
let somaNotas = 0;

let maiorNota = -1;
let menorNota = 11;

let alunoMaiorNota = "";
let alunoMenorNota = "";

for (let i = 0; i < 5; i++) {
    let nome = prompt(`Digite o nome do aluno ${i + 1}: `);
    let nota = Number(prompt(`Digite a nota de ${nome}: `));

    alunos.push({ nome, nota });

    somaNotas += nota;

    if (nota > maiorNota) {
        maiorNota = nota;
        alunoMaiorNota = nome;
    }

    if (nota < menorNota) {
        menorNota = nota;
        alunoMenorNota = nome;
    }
}

let media = somaNotas / 5;

console.log("\n=== RESULTADOS ===");
console.log(`Média da turma: ${media.toFixed(2)}`);
console.log(`Aluno com maior nota: ${alunoMaiorNota} (${maiorNota})`);
console.log(`Aluno com menor nota: ${alunoMenorNota} (${menorNota})`);