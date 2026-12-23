// ==========================================
// 1. SELECIONAR ELEMENTOS DO HTML
// ==========================================

const imagens = document.querySelectorAll(".img_carrossel");

const botaoAnterior = document.querySelector("#botao_anterior");

const botaoProximo = document.querySelector("#botao_proximo");

const indicadores = document.querySelectorAll(".indicador");


// ==========================================
// 2. CONTROLAR O ÍNDICE ATUAL
// ==========================================

let indiceAtual = 0;


// ==========================================
// 3. FUNÇÃO PARA ATUALIZAR O CARROSSEL
// ==========================================

function mostrarImagem() {

    // Percorre todas as imagens
    imagens.forEach((imagem) => {
        imagem.classList.remove("ativo");
    });

    // Percorre todos os indicadores
    indicadores.forEach((indicador) => {
        indicador.classList.remove("ativo");
    });

    // Exibe a imagem correspondente ao índice
    imagens[indiceAtual].classList.add("ativo");

    // Destaca o indicador correspondente
    indicadores[indiceAtual].classList.add("ativo");

}


// ==========================================
// 4. FUNÇÃO PARA AVANÇAR A IMAGEM
// ==========================================

function proximaImagem() {

    indiceAtual++;

    if (indiceAtual >= imagens.length) {
        indiceAtual = 0;
    }

    mostrarImagem();

}


// ==========================================
// 5. FUNÇÃO PARA VOLTAR A IMAGEM
// ==========================================

function imagemAnterior() {

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = imagens.length - 1;
    }

    mostrarImagem();

}


// ==========================================
// 6. EVENTOS DAS SETAS
// ==========================================

botaoProximo.addEventListener("click", proximaImagem);

botaoAnterior.addEventListener("click", imagemAnterior);


// ==========================================
// 7. EVENTOS DOS INDICADORES
// ==========================================

indicadores.forEach((indicador, indice) => {

    indicador.addEventListener("click", () => {

        indiceAtual = indice;

        mostrarImagem();

    });

});


// ==========================================
// 8. INICIALIZAR O CARROSSEL
// ==========================================

mostrarImagem();