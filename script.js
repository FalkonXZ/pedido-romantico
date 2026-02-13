const btnNao = document.getElementById("btnNao");

btnNao.addEventListener("touchstart", fugir);
btnNao.addEventListener("mouseover", fugir);

function aceitou() {
  document.querySelector(".card").innerHTML = `
    <h1>💖 VOCÊ DISSE SIM! EU TE AMO 💖</h1>
    <p>Prometo te amar e te escolher todos os dias ❤️</p>
  `;
}

function fugir() {
  const largura = window.innerWidth - btnNao.offsetWidth;
  const altura = window.innerHeight - btnNao.offsetHeight;

  const x = Math.random() * largura;
  const y = Math.random() * altura;

  btnNao.style.left = x + "px";
  btnNao.style.top = y + "px";
}

  function criarCoracao() {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "❤️";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 20 + 15 + "px";
      heart.style.animationDuration = Math.random() * 3 + 4 + "s";
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 5000);
    }

    setInterval(criarCoracao, 300);

    let tocando = false;
let fadeInterval = null;

function toggleMusica() {
  const musica = document.getElementById("musica");
  const icon = document.getElementById("musicIcon");

  if (!tocando) {
    musica.volume = 0.0;      // começa mudo
    musica.play();
    tocando = true;
    icon.textContent = "🔊";
    icon.style.opacity = 0.6;

    fadeIn(musica);           // chama o aumento suave
  } else {
    fadeOut(musica);          // diminui suave antes de parar
    icon.textContent = "🎵";
    icon.style.opacity = 0.25;
  }
}

function fadeIn(audio) {
  clearInterval(fadeInterval);
  fadeInterval = setInterval(() => {
    if (audio.volume < 0.5) {   // volume máximo (ajuste aqui)
      audio.volume = Math.min(audio.volume + 0.02, 0.5);
    } else {
      clearInterval(fadeInterval);
    }
  }, 150);
}

function fadeOut(audio) {
  clearInterval(fadeInterval);
  fadeInterval = setInterval(() => {
    if (audio.volume > 0.02) {
      audio.volume -= 0.02;
    } else {
      audio.pause();
      audio.volume = 0;
      tocando = false;
      clearInterval(fadeInterval);
    }
  }, 100);
}
