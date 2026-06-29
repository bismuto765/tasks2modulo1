const prompt = require("prompt-sync")();

let notas = [];
let somaTurma = 0;

let melhorMedia = 0;
let melhorAluno = 0;

// Leitura das notas
for (let i = 0; i < 3; i++) {
    notas[i] = [];

    console.log(`\nAluno ${i + 1}`);

    for (let j = 0; j < 4; j++) {
        notas[i][j] = Number(
            prompt(`Digite a ${j + 1}ª nota do aluno ${i + 1}: `)
        );
    }
}

console.log("\n=== MÉDIAS DOS ALUNOS ===");

// Cálculo das médias
for (let i = 0; i < 3; i++) {
    let somaAluno = 0;

    for (let j = 0; j < 4; j++) {
        somaAluno += notas[i][j];
    }

    let mediaAluno = somaAluno / 4;

    console.log(`Aluno ${i + 1}: ${mediaAluno.toFixed(2)}`);

    somaTurma += somaAluno;

    if (mediaAluno > melhorMedia) {
        melhorMedia = mediaAluno;
        melhorAluno = i + 1;
    }
}

// Média geral da turma
let mediaTurma = somaTurma / 12;

console.log("\n=== RESULTADOS ===");
console.log(`Média geral da turma: ${mediaTurma.toFixed(2)}`);
console.log(`Melhor desempenho: Aluno ${melhorAluno}`);
console.log(`Média do melhor aluno: ${melhorMedia.toFixed(2)}`);