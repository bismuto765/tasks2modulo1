const prompt = require("prompt-sync")();

let produtos = [];
let precos = [];

while (true) {
    let nome = prompt("Digite o nome do produto (ou 'sair' para finalizar): ");

    if (nome.toLowerCase() === "sair") {
        break;
    }

    let preco = Number(prompt(`Digite o preço de ${nome}: R$ `));

    produtos.push(nome);
    precos.push(preco);
}

let subtotal = 0;

for (let i = 0; i < precos.length; i++) {
    subtotal += precos[i];
}

let desconto = 0;

if (produtos.length > 3) {
    desconto = subtotal * 0.10;
}

let total = subtotal - desconto;

console.log("\n=== CARRINHO DE COMPRAS ===");

for (let i = 0; i < produtos.length; i++) {
    console.log(`${produtos[i]} - R$ ${precos[i].toFixed(2)}`);
}

console.log(`\nQuantidade de itens: ${produtos.length}`);
console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Desconto: R$ ${desconto.toFixed(2)}`);
console.log(`Total a pagar: R$ ${total.toFixed(2)}`);