//lista de exemplos de arrays

//criando um array
let frutas = ["maçã","banana","laranja"];
console.log (frutas); //output: ["maçã","banana","laranja"]

//criando array numerico
let numeros = [1,2,3,4,5];

console.log(numeros);//output: [1,2,4,5]   

//acessando elementos do array
let carros =["fusca","gol","palio"]
console.log(carros[0]); //output: "fusca"
console.log(carros[1]); //output: "gol"

//alterando elementos do array
let cores = ["vermelho","verde","azul"];
cores [1] ="amarelo"
console.log (cores); //output: ["vermelho","amarelo","azul"]

//descobrindo o tamanho do array
let animais = ["cachorro","gato","coelho","hamster","papagaio","peixe","tartaruga","cobra","leão","tigre"]
console.log(animais.length); //output: 10

//adicionando elementos no final do array com push()
let paises = ["brasil","argentina","chile"]
paises.push("uruguai")
console.log (paises); //output: ["brasil","argentina","chile","uruguai"]

//removendo elementos no final do array com pop ()
let cidades =["são paulo","rio de janeiro","belo horizonte"]
cidades.pop()
console.log (cidades) //output:["são paulo","rio de janeiro"]

//adicionando elementos no começo do array com unshift()
let coresprimarias = ["vermelho","verde"]
coresprimarias.unshift("azul")
console.log (coresprimarias) //output:["azul","vermelho","verde"]

//removendo o primeiro elemento do array com shift()
let frutascitricas = ["limão","laranja","tangerina"]
frutascitricas.shift()
console.log (frutascitricas); //output:["laranja","tangerina"]


//mostrando todos elementos do array com for
let animaisdomesticos =["cachorro","gato","hamster"]
for (let i = 0; i<animaisdomesticos.length; i++){
    console.log(animaisdomesticos[i]);
}
//output:
//cachorro
//gato
//hamster