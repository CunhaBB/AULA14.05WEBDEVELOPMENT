var exemplo = "texto";

var exemplo = "outro texto";

let exemplo2 = 15; //comportamento seguro posso reatribur

exemplo2 = 16;// posso alterar mas não redeclarar let

const exemplo3 = "exemplo"; // imutavel não posso reatribuir nem redeclarar

let exemplo4;

//Exemplo 1 - Não eleva (hoist)
var x = 1;
console.log(x + " " + y); // '1 undefined'
var y = 2; 
//Isso não funcionará, pois o JavaScript apenas eleva declarações
//Example 2 - Hoists
var num1 = 3; 
num2 = 4; 
console.log(num1 + " " + num2); //'3 4'
var num2; //Declara num2 para hoisting
//Example 3 - Hoists
a = 'Cran'; 
b = 'berry'; 
console.log(a + "" + b); // 'Cranberry'
var a, b; //Declara ambos a & b para hoisting

var nome = "Lucas"
function obterNome() {
    var nome = "Jonas"
    console.log(this.nome) //Lucas
}
obterNome()
console.log(nome) //Lucas

// let numero =parseInt(prompt("Digite um Numero:"))
// for (let i = 1; i <= 10; i++) {
//     let resultado = numero * i
//     console.log(`${numero} X ${i} = ${resultado}`)
// }



// let num = parseInt(prompt("Digite um Numero de 1 a 10:"));
// let numeros = [];

// for (let i = 1; i <= num; i++) {
//     numeros.push(i);
// }
// console.log(numeros);

let num = parseInt(prompt("Digite um numero para fatorial:"));
let fatorial = 1;
for (let i = 1; i <= (num-1); i++) {
    fatorial = i * fatorial;
}
console.log(fatorial);