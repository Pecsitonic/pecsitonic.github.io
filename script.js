const translations = {
  "en": {
    "aria.github": "Open GitHub",
    "aria.language": "Change language",
    "common.contact": "Contact me",
    "common.github": "View GitHub",
    "contact.label": "Contact",
    "experience.freelance": "Web Designer & 3D Modeler",
    "experience.peshi": "Owner & Developer",
    "experience.present": "2026 – Present",
    "experience.stonefall": "Commission",
    "experience.title": "Work Experience",
    "overview.aboutOne": "I enjoy creating mods, especially for Hytale and Minecraft. I also work on game development, ports, and freelance projects.",
    "overview.projectsTitle": "Projects",
    "project.kekeCategory": "Mobile app · Team project",
    "project.kekeDescription": "A native Android calorie and meal tracking app, developed collaboratively with Kotlin, Jetpack Compose, Firebase and Supabase.",
    "project.monkiCategory": "Game development",
    "project.monkiDescription": "An Android game featuring customizable characters, explorable worlds, minigames and multiplayer. Built with Unity.",
    "project.vitaCategory": "PS Vita homebrew · Ports",
    "project.vitaDescription": "Unofficial native PS Vita port of Card-Jitsu, adapted from Android using VitaSDK. Other ports remain private."
  },
  "es": {
    "aria.github": "Abrir GitHub",
    "aria.language": "Cambiar idioma",
    "common.contact": "Contactarme",
    "common.github": "Ver GitHub",
    "contact.label": "Contacto",
    "experience.freelance": "Diseñador web y modelador 3D",
    "experience.peshi": "Fundador y desarrollador",
    "experience.present": "2026 – Actualidad",
    "experience.stonefall": "Comisión",
    "experience.title": "Experiencia laboral",
    "overview.aboutOne": "Me gusta crear mods especialmente para Hytale y Minecraft. También trabajo en desarrollo de videojuegos, ports y proyectos freelance.",
    "overview.projectsTitle": "Proyectos",
    "project.kekeCategory": "Aplicación móvil · Proyecto en equipo",
    "project.kekeDescription": "Aplicación nativa de Android para registrar calorías y comidas, desarrollada en equipo con Kotlin, Jetpack Compose, Firebase y Supabase.",
    "project.monkiCategory": "Desarrollo de videojuegos",
    "project.monkiDescription": "Un videojuego para Android con personajes personalizables, mundos por explorar, minijuegos y multijugador. Desarrollado con Unity.",
    "project.vitaCategory": "Homebrew para PS Vita · Ports",
    "project.vitaDescription": "Port nativo no oficial de Card-Jitsu para PS Vita, adaptado desde Android con VitaSDK. Otros ports permanecen privados."
  }
};

const languageSelect = document.getElementById('language-select');
const avatar = document.querySelector('.avatar');

function setLanguage(language) {
  language = language === 'es' ? 'es' : 'en';
  const texts = translations[language];

  document.documentElement.lang = language;
  languageSelect.value = language;

  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = texts[element.dataset.i18n];
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', texts[element.dataset.i18nAria]);
  });

  try {
    localStorage.setItem('pecsitonic-language', language);
  } catch {}
}

let language = 'en';
try {
  language = localStorage.getItem('pecsitonic-language') || 'en';
} catch {}

setLanguage(language);
languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));

function showLocalAvatar() {
  avatar.removeEventListener('error', showLocalAvatar);
  avatar.src = avatar.dataset.avatarFallback;
  avatar.classList.add('avatar-fallback');
}

avatar.addEventListener('error', showLocalAvatar);
if (avatar.complete && !avatar.naturalWidth) {
  showLocalAvatar();
}
