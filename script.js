// ====== EDITE AQUI: tudo o que é pessoal fica neste bloco ======
const CONFIG = {
  // Data em que vocês começaram (ano-mês-diaTHH:MM:SS)
  inicio: "2025-08-17T00:00:00",

  motivos: [
    { pt: "Você é a minha felicidade.", zh: "你是我的幸福。" },
    { pt: "Com você, todos os dias são especiais.", zh: "和你在一起，每一天都很特别。" },
    { pt: "Obrigado por entrar na minha vida.", zh: "谢谢你来到我的生命里。" },
    { pt: "Vamos nos casar, ok?.", zh: "无论在巴西还是在中国，我的心都属于你。" },
    // Adicione os seus motivos de verdade aqui, por exemplo:
    // { pt: "Seu sorriso ilumina meu dia.", zh: "你的笑容照亮我的每一天。" },
  ],

  carta: [
    "Lucy, escrevi este site para dizer, de um jeito diferente, o quanto eu te amo.",
    "Só tenho a agradecer a Deus po ter me presenteado com seu melhor anjinho.",
    "Desde do dia que te conheci as cores do mundo mudaram pra mim, como já te falei mil vezes, seu sorriso colore a vida!",
    "Sua risada e seu jeito me contagiam e dão sentido á minha existência, por você e por nòs to sempre buscando ser o melhor posssivel".
    "Espero continuar com você pra todo o sempre, quero casar, ter filhos, ter uma vida inteira com você, tantas coisas maravilhosas que ainda temos pra viver, ando muito ansioso pra ter tudo isso com você.",
    "Eu te amo. 我爱你。",
  ],
};
// ================================================================

const $ = (id) => document.getElementById(id);

// Motivos
CONFIG.motivos.forEach((m) => {
  const li = document.createElement("li");
  li.textContent = m.pt;
  if (m.zh) {
    const zh = document.createElement("span");
    zh.className = "zh-line";
    zh.textContent = m.zh;
    li.appendChild(zh);
  }
  $("motivos").appendChild(li);
});

// Carta
CONFIG.carta.forEach((texto) => {
  const p = document.createElement("p");
  p.textContent = texto;
  $("carta").appendChild(p);
});

$("carta-btn").addEventListener("click", () => {
  const aberta = !$("carta").hidden;
  $("carta").hidden = aberta;
  $("carta-btn").setAttribute("aria-expanded", String(!aberta));
  $("carta-btn").textContent = aberta ? "Abrir minha carta 💌" : "Fechar a carta";
});

// Contador
function atualizar() {
  const inicio = new Date(CONFIG.inicio).getTime();
  const diff = Math.max(0, Date.now() - inicio);
  const dias = Math.floor(diff / 86400000);
  const horas = Math.floor((diff % 86400000) / 3600000);
  const min = Math.floor((diff % 3600000) / 60000);
  const seg = Math.floor((diff % 60000) / 1000);
  const itens = [[dias, "dias"], [horas, "horas"], [min, "min"], [seg, "seg"]];
  $("contador").innerHTML = itens
    .map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`)
    .join("");
}
atualizar();
setInterval(atualizar, 1000);

// Corações
$("coracoes").addEventListener("click", () => {
  const emojis = ["❤️", "💖", "💕", "🌸", "🧧"];
  for (let i = 0; i < 18; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = `${Math.random() * 95}vw`;
    h.style.fontSize = `${1.2 + Math.random() * 1.8}rem`;
    h.style.animationDelay = `${Math.random() * 0.8}s`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 4000);
  }
});
