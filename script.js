// ✨ Customize
const HER_NAME = "My Princess Amani";
const YOUR_NAME = "Adepp";
const FULL_MESSAGE = `Babyy nakk mintakk maaff I'm soo sorryy sayangg causee babyy tak bacaa chatt sayangg tadii but srslyyy babyy takde internett sayangg babyy tak bawakk fon untukk internett sayangg wifi asramaa tak boleh pakaii andd I wantt to sayy a bigg sorryy to youu if I dissapointed youu sayangg pleasee jangann merajukk with mee pleasee be in a goodmood sayangg i don't want to see you in a badmood ur my priorityy sayangg if anythingg just talkk to meee sayang ur baby is heree alwayss and always keep your smilee everydayy okayy my princess?? I LOVEE YOUU SOO MUCHH MY PRINCESS AMANII COMELL ❤️`;

document.getElementById("hername").textContent = HER_NAME;
document.getElementById("yours").textContent = YOUR_NAME;

const typedEl = document.getElementById("typed");

function typeMessage() {
  typedEl.innerHTML = "";
  const speed = 35;
  let i = 0;

  function step() {
    if (i < FULL_MESSAGE.length) {
      // remove highlight lama
      typedEl.innerHTML = typedEl.innerHTML.replace(/<span class="typing-char">(.*?)<\/span>/, "$1");

      // text siap
      const done = FULL_MESSAGE.slice(0, i);
      // huruf semasa
      const current = FULL_MESSAGE[i];
      // gabung balik
      typedEl.innerHTML = done + `<span class="typing-char">${current}</span>`;
      i++;

      setTimeout(step, speed);
    } else {
      // habiskan
      typedEl.innerHTML = FULL_MESSAGE;
    }
  }
  step();
}

window.addEventListener("load", () => {
  setTimeout(typeMessage, 800);
  generateHearts();
  playMusic();
});

// 🎵 Background music auto-loop
function playMusic() {
  const music = document.getElementById("bgmusic");
  music.volume = 0.6;
  music.loop = true;
  music.play().catch(() => {
    document.body.addEventListener("click", () => music.play(), { once: true });
  });
}

// ❤️ Falling hearts (looping with same number)
function rand(min, max) { return Math.random() * (max - min) + min; }

function generateHearts() {
  const container = document.getElementById("hearts");
  container.innerHTML = "";

  const count = 12;
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    const size = rand(14, 22);
    h.style.width = size + "px";
    h.style.height = size + "px";
    h.style.left = rand(0, 100) + "%";
    h.style.top = "-20px";
    h.style.opacity = rand(0.4, 0.9);
    h.style.transition = `top ${rand(10,18)}s linear, transform ${rand(10,18)}s linear`;
    container.appendChild(h);

    setTimeout(() => {
      h.style.top = "120%";
      h.style.transform = `rotate(${rand(-90,90)}deg)`;
    }, 100);
  }

  setTimeout(generateHearts, 15000);
}
