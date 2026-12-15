// Opcional: legendas só para as fotos que quiser
const legendas = {
  11: "Seu sorriso sempre foi sua parte mais linda",
  12: "Não tinha podia esquecer a foto do maluco desmaiado no banco de trás",
  24: "Você não sabe o quanto me diverti com você nesse dia",
  25: "O dia que experimentamos a bebida coreana, e o mendigo pegou o que sobrou depois",
  29: "Esse foi facilmente um dos dias mais divertidos que já tive",
  31: "Um brinde a nós!",
  34: "Já falei o quanto eu amo te ver sorrir?",
  36: "A Hatsune que era o Hatsuno",
  37: "O segundo Hatsuno",
  44: "Eu realmente tava parecendo uma criança aqui kkkkkkkkk",
  51: "É sério, eu amo seu sorriso"
};

const fotos = [];

function existe(arquivo) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = arquivo;
  });
}

async function carregarFotos() {
  for (let i = 1; ; i++) {
    const arquivo = `fotos/${i}.jpg`;
    if (!(await existe(arquivo))) break;
    fotos.push({ arquivo, legenda: legendas[i] || "" });
  }
}

const carregando = carregarFotos();

const $ = (id) => document.getElementById(id);
const musica = $("musica");
musica.volume = 0.2;
let atual = 0;

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach((t) => (t.hidden = t.id !== id));
}

function mostrarFoto() {
  const { arquivo, legenda } = fotos[atual];
  $("foto").src = arquivo;
  $("foto").alt = legenda;
  $("legenda").textContent = legenda;
  $("contador").textContent = `${atual + 1} de ${fotos.length}`;
  $("anterior").disabled = atual === 0;

  // reinicia a animação
  const p = $("polaroid");
  p.classList.remove("entrando");
  void p.offsetWidth;
  p.classList.add("entrando");
}

function avancar() {
  if (atual === fotos.length - 1) return mostrarTela("final");
  atual++;
  mostrarFoto();
}

function voltar() {
  if (atual === 0) return;
  atual--;
  mostrarFoto();
}

function comecar() {
  atual = 0;
  mostrarTela("album");
  mostrarFoto();
}

$("abrir").addEventListener("click", () => {
  if ($("abrir").classList.contains("aberto")) return;
  $("abrir").classList.add("aberto");
  setTimeout(() => carregando.then(comecar), 6400); // espera o envelope abrir
  musica.play()
    .then(() => ($("som").hidden = false))
    .catch(() => console.warn("Não foi possível tocar musica.mp3"));
});

$("som").addEventListener("click", () => {
  if (musica.paused) musica.play();
  else musica.pause();
  $("som").textContent = musica.paused ? "Tocar música" : "Pausar música";
});

$("proxima").addEventListener("click", avancar);
$("anterior").addEventListener("click", voltar);
$("rever").addEventListener("click", comecar);

document.addEventListener("keydown", (e) => {
  if ($("album").hidden) return;
  if (e.key === "ArrowRight") avancar();
  if (e.key === "ArrowLeft") voltar();
});

// Deslizar o dedo no celular
let inicioX = 0;
$("polaroid").addEventListener("touchstart", (e) => (inicioX = e.touches[0].clientX), { passive: true });
$("polaroid").addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - inicioX;
  if (dx < -50) avancar();
  if (dx > 50) voltar();
});
