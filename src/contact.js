import emailjs from "@emailjs/browser";

const formulaire = document.querySelector("#formulaire-contact");

if (formulaire) {
  emailjs.init({ publicKey: "DzRQ2wUgca2NpaCBC" });

  const SERVICE_ID = "service_8970wzb";
  const TEMPLATE_ID = "template_fmco3xi";
  const bouton = formulaire.querySelector("button[type='submit']");
  const retour = document.querySelector("#retour-envoi");

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    bouton.disabled = true;

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success";
        retour.textContent = "Merci ! Votre message a bien été envoyé.";
        formulaire.reset();
      })
      .catch((error) => {
        console.error("EmailJS :", error);
        retour.className = "alert alert-error";
        retour.textContent =
          "Oups ! L'envoi a échoué. Veuillez réessayer plus tard.";
      })
      .finally(() => {
        bouton.disabled = false;
      });
  });
}
