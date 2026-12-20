// École Horizon — script principal
// Remplacez cette adresse par l'adresse e-mail de l'établissement.
const SCHOOL_EMAIL = "contact@ecolehorizon.ma";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!SCHOOL_EMAIL || SCHOOL_EMAIL === "contact@ecolehorizon.ma") {
      formStatus.textContent = "Démo : remplacez SCHOOL_EMAIL dans script.js par votre adresse e-mail avant publication.";
      return;
    }

    const subject = encodeURIComponent("Demande d'information — " + name);
    const body = encodeURIComponent(
      "Nom : " + name + "\nE-mail : " + email + "\n\nMessage :\n" + message
    );
    window.location.href = `mailto:${SCHOOL_EMAIL}?subject=${subject}&body=${body}`;
    formStatus.textContent = "Votre application e-mail va s'ouvrir pour envoyer le message.";
  });
}
