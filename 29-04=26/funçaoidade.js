function Verificaridade(idade){
    if(idade >= 18){
        return "Maior de idade";
    } else {
        return "Menor de idade";
    }
    }
    console.log(Verificaridade(20));
    console.log(Verificaridade(15)); 