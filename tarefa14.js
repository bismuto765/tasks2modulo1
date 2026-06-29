const prompt = require("prompt-sync")();

const senhaCorreta = "1234";
let senhaDigitada;
let tentativas = 0;

do {
    senhaDigitada = prompt("Digite a senha: ");
    tentativas++;

    if (senhaDigitada === senhaCorreta) {
        console.log("Senha correta! Acesso permitido.");
        break;
    } else {
        console.log("Senha incorreta.");
    }

} while (tentativas < 3);

if (senhaDigitada !== senhaCorreta) {
    console.log("Você esgotou as 3 tentativas. Acesso bloqueado.");
}