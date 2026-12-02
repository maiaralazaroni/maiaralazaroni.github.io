// ✏️ Troque pelo seu nome de usuário do GitHub: os links "Ver código" usam este valor.
const USUARIO_GITHUB = "maiaralazaroni";

// Links para os repositórios
document.querySelectorAll(".link-repo").forEach((link) => {
  const repo = link.dataset.repo || `${USUARIO_GITHUB}.github.io`;
  link.href = `https://github.com/${USUARIO_GITHUB}/${repo}`;
  link.target = "_blank";
  link.rel = "noopener";
});

// Menu do celular: abre e fecha ao tocar no botão ou em um link
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");
botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  botaoMenu.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("aberto")));

// Tema claro/escuro, lembrando a escolha do visitante
const botaoTema = document.querySelector(".tema");
try {
  if (localStorage.getItem("tema") === "escuro") document.body.classList.add("escuro");
} catch (e) { /* navegador sem armazenamento: segue no tema claro */ }
botaoTema.addEventListener("click", () => {
  const escuro = document.body.classList.toggle("escuro");
  try { localStorage.setItem("tema", escuro ? "escuro" : "claro"); } catch (e) {}
});

// Seções aparecem suavemente ao rolar a página
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll("section:not(.hero)").forEach((secao) => {
  secao.classList.add("oculto");
  observador.observe(secao);
});

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
