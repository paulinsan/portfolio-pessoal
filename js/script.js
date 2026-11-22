// ============================================
// PORTFOLIO PESSOAL - script.js
// Este arquivo nao precisa ser alterado.
// ============================================

// ----- Menu do celular (botao ☰) -----
const botaoMenu = document.querySelector(".botao-menu");
const menu = document.querySelector("#menu");

botaoMenu.addEventListener("click", function () {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});

// fecha o menu quando a pessoa clica em um link
const linksDoMenu = document.querySelectorAll(".menu a");

linksDoMenu.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
  });
});

// ----- Ano atual no rodape -----
const ano = document.querySelector("#ano");
ano.textContent = new Date().getFullYear();

// Localiza o botão de alteração de idioma.
const btnIdioma = document.getElementById("btnIdioma");

// Localiza todos os elementos que possuem traduções.
const elementosTraduziveis = document.querySelectorAll("[data-pt][data-en]");

// Define o idioma inicial da página.
let idiomaAtual = "pt";


// Função responsável por alterar o idioma.
function alterarIdioma() {

    // Alterna entre português e inglês.
    idiomaAtual = idiomaAtual === "pt" ? "en" : "pt";

    // Percorre todos os elementos que possuem tradução.
    elementosTraduziveis.forEach(elemento => {

        // Obtém o texto correspondente ao idioma selecionado.
        elemento.textContent = elemento.getAttribute(`data-${idiomaAtual}`);

    });

    // Atualiza o texto do botão.
    btnIdioma.textContent = idiomaAtual === "pt" ? "EN" : "PT";

    // Atualiza o idioma principal do documento HTML.
    document.documentElement.lang = idiomaAtual;
}


// Executa a função quando o botão é clicado.
btnIdioma.addEventListener("click", alterarIdioma);


/* ---------- Animação ao rolar a página ---------- */

// Seleciona todas as seções principais do portfólio
const secoesPortfolio = document.querySelectorAll("main > section");

// Verifica se o navegador permite animações de movimento
const movimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

// Verifica se o navegador suporta IntersectionObserver
if ("IntersectionObserver" in window && !movimentoReduzido) {

    // Ativa os estilos de animação
    document.body.classList.add("com-reveal");

    // Observa quando as seções entram na tela
    const observador = new IntersectionObserver((entradas, observer) => {

        entradas.forEach(entrada => {

            // Verifica se a seção está visível
            if (entrada.isIntersecting) {

                // Adiciona a classe que inicia a animação
                entrada.target.classList.add("visivel");

                // Para de observar a seção depois da animação
                observer.unobserve(entrada.target);
            }
        });

    }, {
        threshold: 0.05
    });

    // Adiciona todas as seções ao observador
    secoesPortfolio.forEach(secao => {
        observador.observe(secao);
    });
}
