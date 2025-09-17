//Cardápio

let comida = "Cardápio: \nPizza \nHambúrguer \nSalada \nRefrigerante";
let opcao = 4;
switch (opcao){
    case 1:
        opcao = "Pizza";
        break;
    case 2:
        opcao = "Hambúrguer";
        break;
    case 3:
        opcao = "Salada";
        break;
    case 4:
        opcao = "Refrigerante";
        break;
    default:
        opcao = "Opção inválida";
}
console.log(comida);

console.log("\n" + opcao + " escolhida(o). Bom apetite!");


//Cinema

let idade = 11;
let ingresso = 20;
estudante = false;


if (idade < 12) {
    ingresso = 0;
} 
if (estudante) {
    ingresso = 10;
} else if (idade >= 60) {
    ingresso = 14;
}
console.log("\n\nValor do ingresso: R$ " + ingresso + ",00");


//Voto

let idadeVoto = 19;
if (idadeVoto < 16){
    console.log("\n\nNão pode votar");
} else if (idadeVoto >= 16 && idadeVoto < 17 || idadeVoto >= 70){
    console.log("\n\nVoto opcional");
} else {
    console.log("\n\nVoto obrigatório");
}
