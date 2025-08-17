function variavelLocal() {
    let idade = 15;
}

console.log(idade);

if (5 == 5) {
    var n = 5;
}

console.log(n)

console.log(funcaoDeclarada(1, 2))

function funcaoDeclarada(a, b) {
    return a + b
}

console.log(funcaoExpressao())
const funcaoExpressao = () => {
    console.log("Expressao de funcao")
}

const obj = {
    nome: "Clayton",
    falar: function() {
        console.log(this.nome);
    }
};

obj.falar(); // Clayton ✅

const obj2 = {
    nome: "Clayton",
    falar: () => {
        console.log(this.nome);
    }
};

obj2.falar(); // undefined ❌