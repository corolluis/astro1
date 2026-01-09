// src/i18n/utils.ts

export const ui = {
  ca: {
    "index.titol": "Benvinguts a Astro",
    "index.descripcio": "Aquesta és una web multiidioma ultra ràpida.",
    "sobre.titol": "Sobre nosaltres",
    "sobre.text": "Som un equip apassionat per la tecnologia.",
  },
  es: {
    "index.titol": "Bienvenidos a Astro",
    "index.descripcio": "Esta es una web multiidioma ultra rápida.",
    "sobre.titol": "Sobre nosotros",
    "sobre.text": "Somos un equipo apasionado por la tecnología.",
  },
  en: {
    "index.titol": "Welcome to Astro",
    "index.descripcio": "This is an ultra-fast multi-language website.",
    "sobre.titol": "About us",
    "sobre.text": "We are a team passionate about technology.",
  },
} as const;

// Funció per obtenir l'idioma des de la URL (ex: /ca/sobre -> ca)
export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return 'ca'; // Idioma per defecte
}

// Funció "t" (translate) per agafar el text correcte
export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof lang]) {
    return ui[lang][key] || ui['ca'][key];
  }
}
