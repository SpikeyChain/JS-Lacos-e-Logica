var nome01 = Axel /* "=" - Siginifica "receber" em programação */
var nome02 = Roxas

var juncaoNome = nome01 + nome02

console.log("O primeiro nome é" + nome01 + "e o segundo nome é" + nome02 + "e a junção dos dois nomes é" + juncaoNome)

console.log("4 + 8 = 12")

function mostrarResultado(){
    var numero01 = 4
    var numero02 = 8
    var soma = numero01 + numero02
    
    document.querySelector('#demo').innerHTML = 'Resultado: ' + soma
}