//Aula 2 exercicio 01 sobre madia

function calcularMedia(n1, n2, n3) {
  return (n1 + n2 + n3) / 3;
}
let media = calcularMedia(70, 60, 80);
console.log('A media é', media);

//Exercicio 02
//Fução do Numero Maior

function maiorNumero(n1, n2) {
  if (n1 > n2) {
    console.log('O numero n1 é maior que o numero n2');
  } else {
    console.log('O numero n2 é maior que o numero n1');
  }
}
let numeroMaio = maiorNumero(1, 2);

//Exercicio 03
//Verificando se o numero é positivo ou negativo
function verificar(n1) {
  if (n1 > 0) {
    console.log('O numero n1 é positivo');
  } else {
    console.log('O numero é negativo');
  }
}
let Verificação = verificar(1);
