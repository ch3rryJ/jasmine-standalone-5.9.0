//AQUI VAI FICAR O CÓDIGO FONTE
function inteiro(inteiro) {
    return inteiro
}

function divisao(inteiro) {
    if(inteiro % 3 == 0){
        return "Fizz"
    }
    if(inteiro % 5 == 0){
        return "Buzz"
    }
    return inteiro
}

function soma(a,b) {
    return a + b
}

//1
function multiplicacao(a,b, c) {
    return a * b * c
}

//2
function divisaoo(a,b) {
    if(b == 0){
        return "Não é possível dividir por 0"
    }
    return a / b
}

//3
function celsiusFahrenheit(celsius) {
    return (celsius * 9/5) + 32
}


function fahrenheitCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9
}

//4
function media(a,b,c) {
    return (a + b + c) / 3
}

//5
function contarCaracteres(string) {
    return string.length
}

//6
function calculadora(a, b, operacao) {
    if(operacao == "+"){
        return a + b
    }
    if(operacao == "-"){
        return a - b
    }
    if(operacao == "*"){
        return a * b
    }
    if(operacao == "/"){
        if(b == 0){
            return "Não é possível dividir por 0"
        }
        return a / b
    }
}