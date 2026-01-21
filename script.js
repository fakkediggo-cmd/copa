console.log("JS carregou!");

const teams = document.querySelectorAll(".team");
const carousel = document.querySelector(".carousel");

let current = 0;
let startX = 0;

// Mapa de bandeiras
const flagMap = {
  brasil: "🇧🇷",
  espanha: "🇪🇸",
  franca: "🇫🇷",
  argentina: "🇦🇷"
};

// Função que mostra a section ativa
function showTeam(index) {
  teams.forEach((team, i) => {
    team.classList.remove("active", "left");

    if (i === index) {
      team.classList.add("active");
    } 
    else if (i < index) {
      team.classList.add("left");
    }
  });

  // Bandeiras da section atual
  const activeTeam = teams[index].dataset.team;
  if (flagMap[activeTeam]) {
    dropFlags(flagMap[activeTeam]);
  }
}

// Próxima / anterior
function nextTeam() {
  current = (current + 1) % teams.length;
  showTeam(current);
}

function prevTeam() {
  current = (current - 1 + teams.length) % teams.length;
  showTeam(current);
}

// ======= EFEITO DAS BANDEIRAS =======

function dropFlags(emoji) {
  for (let i = 0; i < 70; i++) {
    const flag = document.createElement("div");
    flag.classList.add("flag");
    flag.innerText = emoji;

    flag.style.left = Math.random() * 100 + "vw";
    flag.style.animationDuration = 2 + Math.random() * 2 + "s";
    flag.style.fontSize = 1.5 + Math.random() * 1.5 + "rem";

    document.body.appendChild(flag);

    setTimeout(() => {
      flag.remove();
    }, 4000);
  }
}

// ======= CONTROLES =======

// Clique no desktop para avançar (teste rápido)
document.body.addEventListener("click", nextTeam);

// Swipe no mobile
carousel.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

carousel.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  if (diff > 50) nextTeam();
  if (diff < -50) prevTeam();
});

// Inicializa
showTeam(current);