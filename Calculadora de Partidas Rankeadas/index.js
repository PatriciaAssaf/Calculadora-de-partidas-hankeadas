function calcularNivel(vitorias, derrotas) {
    // Calcula o saldo de Rankeadas
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";
    
    // Determina o nível com base no número de vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    } else {
        // Para o caso de exatamente 10 vitórias
        nivel = "Ferro";
    }
    
    // Exibe a mensagem conforme solicitado no enunciado
    console.log("O Herói tem de saldo de " + saldoVitorias + " está no nível de " + nivel);
    
    // Retorna o resultado
    return { saldoVitorias, nivel };
}

// Testando a função com os casos especificados
calcularNivel(5, 3);     // Ferro
calcularNivel(15, 5);    // Bronze
calcularNivel(30, 10);   // Prata
calcularNivel(65, 20);   // Ouro
calcularNivel(85, 25);   // Diamante
calcularNivel(95, 30);   // Lendário
calcularNivel(120, 40);  // Imortal