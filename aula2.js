function soma(a, b) { return a + b; }
console.log(soma(1, 2));

const dividir = function (a, b) {
    return a / b;
}

console.log(dividir(10, 2));

const multiplicar = (a, b) => a * b;
console.log(multiplicar(10, 2));

function mensagem() {
    console.log("Eu estou aprendendo JS!")
}

mensagem();

function recebeOutra(fn) {
    console.log(fn());
}

recebeOutra(() => "Funcao que recebe outra")