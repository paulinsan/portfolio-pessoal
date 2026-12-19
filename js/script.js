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

/* ---------- Destaque do menu selecionado ---------- */

(() => {

    // Seleciona o menu e seus links
    const menuNavegacao = document.querySelector(".menu");
    
    if (!menuNavegacao) return;

    const linksNavegacao = menuNavegacao.querySelectorAll("a[href^='#']");

    // Marca o link correspondente à seção selecionada
    function marcarLinkAtivo(hash) {

        linksNavegacao.forEach(link => {

            // Verifica se o link corresponde à seção selecionada
            const selecionado = link.getAttribute("href") === hash;

            // Adiciona ou remove a classe ativo
            link.classList.toggle("ativo", selecionado);

            // Atualiza a informação de acessibilidade
            if (selecionado) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    // Identifica quando o visitante clica em um link
    menuNavegacao.addEventListener("click", (evento) => {

        const linkClicado = evento.target.closest("a[href^='#']");

        if (!linkClicado) return;

        marcarLinkAtivo(linkClicado.getAttribute("href"));
    });

    // Atualiza a seleção ao utilizar voltar ou avançar no navegador
    window.addEventListener("hashchange", () => {
        marcarLinkAtivo(window.location.hash);
    });

    // Verifica se a página já foi aberta em uma seção específica
    if (window.location.hash) {
        marcarLinkAtivo(window.location.hash);
    }

})();


/* ---------- Alternância entre tema escuro e claro ---------- */

// Recupera o tema salvo no navegador
const temaSalvo = localStorage.getItem("tema");

// Define o tema inicial
let temaAtual = temaSalvo === "claro" ? "claro" : "escuro";

// Seleciona o botão
const btnTema = document.getElementById("btnTema");

// Aplica o tema na página
function aplicarTema() {

    // Define o atributo no elemento HTML
    document.documentElement.setAttribute("data-tema", temaAtual);

    // Atualiza o ícone do botão
    const iconeTema = btnTema.querySelector("i");

    iconeTema.className = temaAtual === "escuro"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";

    // Atualiza a descrição para acessibilidade
    btnTema.setAttribute(
        "aria-label",
        temaAtual === "escuro"
            ? "Ativar tema claro"
            : "Ativar tema escuro"
    );

    // Atualiza o estado do botão
    btnTema.setAttribute(
        "aria-pressed",
        temaAtual === "claro"
    );

    // Salva a preferência do visitante
    localStorage.setItem("tema", temaAtual);
}

// Aplica o tema ao carregar a página
aplicarTema();

// Alterna entre os temas ao clicar
btnTema.addEventListener("click", () => {

    temaAtual = temaAtual === "escuro" ? "claro" : "escuro";

    aplicarTema();

});

/* ---------- Botão flutuante "voltar ao topo" ---------- */

// Seleciona o botão
const btnVoltarTopo = document.querySelector(".voltar-topo");

// Verifica a posição da página
function verificarRolagem() {

    if (window.scrollY > 300) {
        btnVoltarTopo.classList.add("visivel");
    } else {
        btnVoltarTopo.classList.remove("visivel");
    }

}

// Verifica a rolagem da página
window.addEventListener("scroll", verificarRolagem);

// Verifica a posição inicial ao carregar a página
verificarRolagem();

/* ---------- Janela flutuante (modal) dos projetos ---------- */

(() => {

    const grade = document.querySelector(".grade-projetos");
    const modal = document.getElementById("modal-projeto");

    // Se o modal não existir no HTML, não faz nada
    if (!grade || !modal) return;

    const corpo = modal.querySelector(".modal-corpo");
    const botaoFechar = modal.querySelector(".modal-fechar");

    let cardAtivo = null;
    let timer;

    // Abre o modal com os dados do card clicado
    function abrirModal(card) {
        clearTimeout(timer);
        cardAtivo = card;

        // Copia imagem e conteúdo do card (já no idioma atual)
        const imagem = card.querySelector("img").cloneNode(true);
        const conteudo = card.querySelector(".card-conteudo").cloneNode(true);
        conteudo.querySelector("h3").id = "modal-titulo";
        corpo.replaceChildren(imagem, conteudo);

        modal.hidden = false;
        document.body.classList.add("modal-aberto");

        requestAnimationFrame(() => {
            modal.classList.add("visivel");
            botaoFechar.focus();
        });
    }

    // Fecha o modal e devolve o foco ao card
    function fecharModal() {
        if (modal.hidden) return;

        modal.classList.remove("visivel");
        document.body.classList.remove("modal-aberto");

        timer = setTimeout(() => {
            modal.hidden = true;
            corpo.replaceChildren();
        }, 250);

        if (cardAtivo) cardAtivo.focus();
    }

    // Deixa cada card clicável e acessível pelo teclado
    grade.querySelectorAll(".card-projeto").forEach(card => {

        card.tabIndex = 0;

        card.addEventListener("click", evento => {
            // Links "Código" e "Ver site" continuam abrindo direto
            if (evento.target.closest("a")) return;
            abrirModal(card);
        });

        card.addEventListener("keydown", evento => {
            if (evento.target === card && (evento.key === "Enter" || evento.key === " ")) {
                evento.preventDefault();
                abrirModal(card);
            }
        });
    });

    // Fecha pelo botão X
    botaoFechar.addEventListener("click", fecharModal);

    // Fecha ao clicar no fundo escuro
    modal.addEventListener("click", evento => {
        if (evento.target === modal) fecharModal();
    });

    // Fecha com a tecla Esc
    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") fecharModal();
    });

    // Mantém o Tab dentro do modal enquanto ele está aberto
    modal.addEventListener("keydown", evento => {
        if (evento.key !== "Tab") return;

        const focaveis = modal.querySelectorAll("button, a[href]");
        const primeiro = focaveis[0];
        const ultimo = focaveis[focaveis.length - 1];

        if (evento.shiftKey && document.activeElement === primeiro) {
            evento.preventDefault();
            ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
            evento.preventDefault();
            primeiro.focus();
        }
    });

})();