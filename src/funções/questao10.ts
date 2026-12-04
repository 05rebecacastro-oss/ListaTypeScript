// 10. Calculadora de IMC com Classificação.
// Um personal trainer precisa de uma ferramenta para avaliar seus alunos.
//  Função calcular_imc(peso, altura): Retorna o resultado da fórmula IMC = peso/altura².

//  Função classificar_imc(valor_imc): Recebe o IMC e retorna uma string:
// o Abaixo de 18.5: &quot;Abaixo do peso&quot;
// o Entre 18.5 e 24.9: &quot;Peso Normal&quot;
// o 25 ou mais: &quot;Sobrepeso&quot;

//  Função exibir_laudo(nome, classificacao): Imprime: &quot;Paciente: [nome] - Status:
// [classificacao]&quot;.
//  Uso: Peça o nome, peso e altura, processe os dados e exiba o laudo.

<<<<<<< HEAD
let nome:string = String(prompt("qual seu nome?"))
let peso:number = Number(prompt("qual o seu peso?"))
let altura:number = Number(prompt("qual sua altura?"))
let IMC:any
=======

let peso:number = Number(prompt("qual o seu peso?"))
let altura:number = Number(prompt("qual sua altura?"))
let IMC
>>>>>>> 5bb4e805ce69e17499613bac4324e0d79b77777c

function calcular_imc(peso:any, altura:any){
    return IMC = peso/(altura*altura)
}
function classificar_imc(valor_imc:number):string{
<<<<<<< HEAD
    if (IMC < 18.5){
        return "abaixo do peso"
    }else if (IMC > 18.5 && IMC < 24.9){
        return "peso normal"
    }else if (IMC > 25){
        return "sobrepeso"
    }
}
function exibir_laudo(nome:any, classificacao:any){
    console.log("paciente:" + nome + "<br>" + "status:" + IMC)
=======
    if ()
>>>>>>> 5bb4e805ce69e17499613bac4324e0d79b77777c
}