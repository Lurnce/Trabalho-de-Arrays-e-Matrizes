let minhasfrutas = ["Maça", "Banana", "Melancia", "Manga", "Laranja", "Abacaxi", "Kiwi", "Ameixa", "Cereja", "Melão", "Abacate", "Ameixa", "Pitaya", "Jaca", "Jabuticaba", "Mexirica", "Bergamota", "Pera", "Tangerina", "Uva", "Carambola"];

function mostrarItemArray() {
    let paraResultado = document.getElementById("resultado-array");
    paraResultado.innerText = "Item na posição [1]: " + minhasfrutas[1];
}

let meuTabuleiro = [
    ["Posição [0][0]", "Posição [0][1]"],
    ["Posição [1][0]", "Posição [1][1]"]
];

function mostrarItemMatriz(linha, coluna) {
    let paraResultado = document.getElementById("resultado-matriz");
    
    let celulas = document.querySelectorAll(".grade-matriz td");
    celulas.forEach(celula => celula.classList.remove("celula-destaque"));

    let valorEncontrado = meuTabuleiro[linha][coluna];
    paraResultado.innerText = "Você acessou a Linha [" + linha + "] e Coluna [" + coluna + "] e encontrou: " + valorEncontrado;

    let celulaAlvo = document.getElementById("celula-" + linha + "-" + coluna);
    if (celulaAlvo) {
        celulaAlvo.classList.add("celula-destaque");
    }
}

function buscarNoArray() {
    let posicaoDigitada = document.getElementById("input-posicao").value;
    let resultado = document.getElementById("resultado-dinamico");

    let indice = parseInt(posicaoDigitada);
    
    if (indice >= 0 && indice < minhasfrutas.length) {
        resultado.innerText = "Na posição [" + indice + "] você encontrou: " + minhasfrutas[indice];
    } else {
        resultado.innerText = "Posição inválida! Escolha um número entre 0 e 8.";
    }
}

function gerarListaInterativa () {
    let container = document.getElementById("lista-frutas");
    container.innerHTML = "";
    minhasfrutas.forEach(());
}
