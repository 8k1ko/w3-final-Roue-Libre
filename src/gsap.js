import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

export function gsapAnimations() {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  const animations = gsap.matchMedia();

  animations.add("(prefers-reduced-motion: no-preference)", () => {
    const logo = document.querySelector("#logo-engrenage");

    if (logo) {
      gsap.to(logo, {
        rotation: 360,
        transformOrigin: "50% 50%",
        duration: 18,
        repeat: -1,
        ease: "none",
      });
    }

    const titreHero = document.querySelector("#titre-hero");
    const slogan = document.querySelector("#slogan");
    const boutonJouer = document.querySelector("#bouton-jouer");

    if (titreHero && slogan && boutonJouer) {
      const texteSlogan = slogan.textContent.trim();

      gsap
        .timeline()
        .from(titreHero, { y: 35, opacity: 0, duration: 0.8 })
        .fromTo(
          slogan,
          { text: "" },
          { text: texteSlogan, duration: 1.4, ease: "none" },
          "-=0.25",
        )
        .from(boutonJouer, { y: 20, opacity: 0, duration: 0.6 }, "-=0.2");
    }

    const cartes = document.querySelectorAll(".carte");

    if (cartes.length > 0) {
      gsap.from(cartes, {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        scrollTrigger: {
          trigger: cartes[0],
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }

    const infos = document.querySelectorAll(".infos");

    if (infos.length > 0) {
      gsap.from(infos, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        scrollTrigger: {
          trigger: infos[0],
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }

    const niveaux = document.querySelectorAll(".niveau");

    if (niveaux.length > 0) {
      gsap.from(niveaux, {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        scrollTrigger: {
          trigger: niveaux[0],
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }

    const controles = document.querySelector("#controles");

    if (controles) {
      const contenuControles = controles.querySelectorAll("h2, table, .alert");

      if (contenuControles.length > 0) {
        gsap.from(contenuControles, {
          y: 25,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          scrollTrigger: {
            trigger: controles,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }
  });
}
