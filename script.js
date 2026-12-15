// Opcional: legendas só para as fotos que quiser
const legendas = {
  1: "Depois desse dia, nunca mais esquecemos o casal do beijo infinito",
  2: "",
  3: "No caminho pro nosso primeiro evento juntos",
  4: "Não tinha podia esquecer a foto do maluco desmaiado no banco de trás",
  5: "Nunca deixo de gostar dos seus olhos",
  6: "Fotinha pra pegar o teto do ônibus",
  7: "Mais uma",
  8: "A gente morto depois de passar 1 hora na fila pela batata no cone",
  9: "Seguimos traumatizados com a batata",
  10: "",
  11: "Momentos antes da gente começar a dançar mais que profissional",
  12: "Momentos depois da gente sair correndo pelo evento pra chegar a tempo do show",
  13: "Esse foi o show do cara exibindo seus glúteos (que eu não vi KKKK)",
  14: "",
  15: "Finalzinho do nosso dia de Anime Friends, e facilmente um dos melhores dias que já tive",
  16: "Fotinha zoando um pouco, pq nós não podemos perder o costume",
  17: "O dia que o mendigo pegou nossa bebida coreana",
  18: "",
  19: "",
  20: "Esse foi um dos dias que eu mais fiquei feliz na minha vida, sabia?",
  21: "",
  22: "Nosso data no litoral fun center, que você ganhou de mim no jogo de luta de novo",
  23: "Um brinde a nós!",
  24: "",
  25: "Eu simplesmente amo esse seu sorriso",
  26: "Não tem nada que eu não faria pra não te ver sorrir assim sempre",
  27: "",
  28: "A Hatsune Miku que acabou sendo o Hatsuno Miku",
  29: "O segundo Hatsuno Miku",
  30: "Nossas fotinhas no espelho do anime friends (eu amei elas)",
  31: "",
  32: "Eu tava com a maior cara de acabado kkkkkk, e você seguia perfeita",
  33: "Nossos dias de filminho no cinema sempre foram alguns dos meus favoritos",
  34: "",
  35: "",
  36: "Eu realmente tava parecendo uma criança te segurando kkkkkk",
  37: "Acho que nunca te falei, mas eu fiquei muito feliz nesse dia",
  38: "Você voltando comigo pra PG, e nós conversando juntos o caminho todo",
  39: "Ahhhhh eu amo esse sorriso",
  40: "Coringou",
  41: "Modo sério: ativado",
  42: "S2",
  43: "Você tava simplesmente divinamente bela nesse dia (mais do que o normal)",
  44: "Achei essa colagem muito fofa, e resolvi colocar aqui",
  45: "Eu amo como nós sempre tiramos uma fotinha assim",
  46: "Eu com cara de paisagem",
  47: "Fotinha tremida com beijinho",
  48: "E nós relaxando na cadeira de massagem"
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
