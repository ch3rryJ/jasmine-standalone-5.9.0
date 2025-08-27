//AQUI VAI FICAR O TESTE
it("Listagem", function(){
    expect(inteiro(1)).toBe(1)
    expect(inteiro(2)).toBe(2)
    expect(inteiro(3)).toBe(3)
})

it("Fizz Buzz", function(){
    expect(divisao(1)).toBe(1)
    expect(divisao(2)).toBe(2)
    expect(divisao(3)).toBe("Fizz")
    expect(divisao(4)).toBe(4)
    expect(divisao(5)).toBe("Buzz")
    expect(divisao(6)).toBe("Fizz")
    expect(divisao(7)).toBe(7)
    expect(divisao(8)).toBe(8)
    expect(divisao(9)).toBe("Fizz")
    expect(divisao(10)).toBe("Buzz")
})

it("Soma", function(){
    expect(soma(3,7)).toBe(10)
    expect(soma(4,6)).toBe(10)
})

//1
it("Multiplicação", function(){
    expect(multiplicacao(3,7,3)).toBe(63)
    expect(multiplicacao(4,6,2)).toBe(48)
    expect(multiplicacao(1,5,5)).toBe(25)
})

//2
it("Divisãoo", function(){
    expect(divisaoo(10,2)).toBe(5)
    expect(divisaoo(9,0)).toBe("Não é possível dividir por 0")
    expect(divisaoo(8,4)).toBe(2)
})

//3
it("Celsius para Fahrenheit", function(){
    expect(celsiusFahrenheit(0)).toBe(32)
    expect(celsiusFahrenheit(100)).toBe(212)
    expect(celsiusFahrenheit(37)).toBe(98.6)
})

//4
it("Fahrenheit para Celsius", function(){
    expect(fahrenheitCelsius(32)).toBe(0)
    expect(fahrenheitCelsius(212)).toBe(100)
    expect(fahrenheitCelsius(98.6)).toBe(37)
})

//5
it("Média", function(){
    expect(media(3,6,9)).toBe(6)
    expect(media(4,6,8)).toBe(6)
    expect(media(5,5,5)).toBe(5)
})

//6
it("Contar Caracteres", function(){
    expect(contarCaracteres("banana")).toBe(6)
    expect(contarCaracteres("abacaxi")).toBe(7)
    expect(contarCaracteres("uva")).toBe(3)
})

//7
it("Calculadora", function(){
    expect(calculadora(10,5,"+")).toBe(15)
    expect(calculadora(10,5,"-")).toBe(5)
    expect(calculadora(10,5,"*")).toBe(50)
    expect(calculadora(10,5,"/")).toBe(2)
    expect(calculadora(10,0,"/")).toBe("Não é possível dividir por 0")
})