import "./style.css";
import { gsapAnimations } from "./gsap.js";
import "./graphiques.js";
import "./contact.js";

gsapAnimations();

// ===== Thème mémorisé (localStorage) =====
const interrupteur = document.querySelector(".theme-controller");

if (localStorage.getItem("theme") === "roue-jour") {
  interrupteur.checked = true;
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem("theme", "roue-jour");
  } else {
    localStorage.setItem("theme", "roue-nuit");
  }
});

// ===== Musique d'ambiance =====
const musique = document.querySelector("#musique");
const boutonSon = document.querySelector("#bouton-son");
const iconeSon = document.querySelector("#icone-son");

musique.volume = 0.4;

boutonSon.addEventListener("click", () => {
  if (musique.paused) {
    musique.play();
    iconeSon.className = "icon-volume-2";
  } else {
    musique.pause();
    iconeSon.className = "icon-volume-x";
  }
});

// ===== Effet sonore (accueil seulement) =====
const boutonJouer = document.querySelector("#bouton-jouer");
const sonClic = document.querySelector("#son-clic");

if (boutonJouer) {
  boutonJouer.addEventListener("click", () => {
    sonClic.currentTime = 0;
    sonClic.play();
  });
}
