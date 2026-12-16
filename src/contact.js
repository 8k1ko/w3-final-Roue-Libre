import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  emailjs.init({ publicKey: "DzRQ2wUgca2NpaCBC" })

  const SERVICE_ID = "service_8970wzb"
  const TEMPLATE_ID = "template_fmco3xi"
  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault()
    bouton.disabled = true

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    }

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
      })
      .catch((error) => {
        console.error("EmailJS send failed:", error)
        retour.className = "alert alert-error"
        const detail = error && (error.text || error.message)
        retour.textContent = detail
          ? `Échec EmailJS : ${detail}`
          : "Échec EmailJS. Aucun détail fourni; vérifie la console du navigateur."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}
