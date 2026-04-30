function Calculardesconto(Valor, Desconto){
    return Valor - (Valor * (Desconto / 100));
}
console.log(Calculardesconto(50, 5));
console.log(Calculardesconto(100, 20)); 