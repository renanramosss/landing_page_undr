// =====================================================
// UNDR - Funcionalidades em JavaScript
// Arquivo: js/script.js
// =====================================================

// Número do WhatsApp da loja: DDI + DDD + número, só dígitos.
// Exemplo: "5581999999999". TROQUE pelo número real!
const WHATSAPP_NUMERO = "5500000000000";

// Link do Instagram da marca
const INSTAGRAM_URL = "https://www.instagram.com/undr.sneakers";

// Nomes das classes que o CSS precisa ter (combine com quem faz o CSS)
const CLASSE_MENU_ABERTO = "aberto";       // aplicada no <nav id="menu">
const CLASSE_DEPOIMENTO_ATIVO = "ativo";   // aplicada no depoimento visível

// Tempo entre um depoimento e outro (em milissegundos)
const TEMPO_AUTOPLAY = 6000;

// 1. MENU HAMBÚRGUER (celular)

const menuBotao = document.querySelector("#menu-botao");
const menu = document.querySelector("#menu");

function alternarMenu() {
  // toggle: se a classe existe, remove; se não existe, adiciona
  const aberto = menu.classList.toggle(CLASSE_MENU_ABERTO);

  menuBotao.setAttribute("aria-expanded", aberto);
  menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  menuBotao.textContent = aberto ? "✕" : "☰";
}

function fecharMenu() {
  menu.classList.remove(CLASSE_MENU_ABERTO);
  menuBotao.setAttribute("aria-expanded", false);
  menuBotao.setAttribute("aria-label", "Abrir menu");
  menuBotao.textContent = "☰";
}

if (menuBotao && menu) {
  menuBotao.setAttribute("aria-expanded", false);
  menuBotao.addEventListener("click", alternarMenu);

  // Fecha o menu ao clicar em qualquer link dele
  const linksMenu = menu.querySelectorAll("a");
  linksMenu.forEach(function (link) {
    link.addEventListener("click", fecharMenu);
  });

  // Fecha o menu ao apertar a tecla Esc
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      fecharMenu();
    }
  });
}

// 2. CARROSSEL DE DEPOIMENTOS

const depoimentos = document.querySelectorAll(".depoimento");
const setaAnterior = document.querySelector("#seta-anterior");
const setaProxima = document.querySelector("#seta-proxima");
const carrossel = document.querySelector(".carrossel");

let indiceAtual = 0;   // posição do depoimento que está aparecendo
let temporizador;      // guarda o "relógio" do autoplay

function mostrarDepoimento(indice) {
  // Se passou do último, volta para o primeiro (e vice-versa)
  if (indice < 0) {
    indice = depoimentos.length - 1;
  }
  if (indice >= depoimentos.length) {
    indice = 0;
  }

  // Só o depoimento da posição "indice" recebe a classe ativa
  depoimentos.forEach(function (depoimento, posicao) {
    depoimento.classList.toggle(CLASSE_DEPOIMENTO_ATIVO, posicao === indice);
  });

  indiceAtual = indice;
}

function proximoDepoimento() {
  mostrarDepoimento(indiceAtual + 1);
}

function depoimentoAnterior() {
  mostrarDepoimento(indiceAtual - 1);
}

function iniciarAutoplay() {
  pararAutoplay(); // garante que nunca existam dois relógios ao mesmo tempo
  temporizador = setInterval(proximoDepoimento, TEMPO_AUTOPLAY);
}

function pararAutoplay() {
  clearInterval(temporizador);
}

if (depoimentos.length > 0) {
  mostrarDepoimento(0); // começa no primeiro

  if (setaProxima) {
    setaProxima.addEventListener("click", function () {
      proximoDepoimento();
      iniciarAutoplay(); // reinicia a contagem depois do clique
    });
  }

  if (setaAnterior) {
    setaAnterior.addEventListener("click", function () {
      depoimentoAnterior();
      iniciarAutoplay();
    });
  }

  // Passa sozinho, mas pausa enquanto o mouse está em cima
  if (carrossel) {
    carrossel.addEventListener("mouseenter", pararAutoplay);
    carrossel.addEventListener("mouseleave", iniciarAutoplay);
  }

  iniciarAutoplay();
}

// 3. ROLAGEM SUAVE NOS LINKS INTERNOS (#colecao, #ofertas...)

const linksInternos = document.querySelectorAll('a[href^="#"]');

linksInternos.forEach(function (link) {
  const destino = link.getAttribute("href");

  // Ignora links "#" vazios (eles são tratados nos botões abaixo)
  if (destino.length > 1) {
    link.addEventListener("click", function (evento) {
      const secao = document.querySelector(destino);

      if (secao) {
        evento.preventDefault(); // impede o "pulo" seco da página
        secao.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
});

// 4. BOTÕES DE OFERTAS E CONTATO (WhatsApp e Instagram)

function criarLinkWhatsApp(mensagem) {
  // encodeURIComponent troca espaços e acentos por códigos aceitos em links
  return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensagem);
}

function abrirEmNovaAba(link) {
  link.target = "_blank";
  link.rel = "noopener";
}

// Cada oferta manda uma mensagem já com o nome da campanha
const ofertas = document.querySelectorAll("#ofertas .oferta");

ofertas.forEach(function (oferta) {
  const botao = oferta.querySelector(".botao");
  const titulo = oferta.querySelector("h3");

  if (botao && titulo) {
    const nomeOferta = titulo.textContent;
    botao.href = criarLinkWhatsApp('Olá! Tenho interesse na oferta "' + nomeOferta + '".');
    abrirEmNovaAba(botao);
  }
});

// Seção de contato: 1º botão = WhatsApp, 2º botão = Instagram
const botoesContato = document.querySelectorAll("#contato .botao");

if (botoesContato.length >= 2) {
  botoesContato[0].href = criarLinkWhatsApp("Olá! Vim pelo site da UNDR e quero encontrar o meu par.");
  abrirEmNovaAba(botoesContato[0]);

  botoesContato[1].href = INSTAGRAM_URL;
  abrirEmNovaAba(botoesContato[1]);
}