export const languages = {
  ca: 'Català',
  es: 'Español',
  en: 'English',
};

export const ui = {
  ca: {
    'nav.inici': 'Inici',
    'nav.sobre': 'Sobre nosaltres',
    'footer.copy': 'Creat amb Astro',
  },
  es: {
    'nav.inici': 'Inicio',
    'nav.sobre': 'Sobre nosotros',
    'footer.copy': 'Creado con Astro',
  },
  en: {
    'nav.inici': 'Home',
    'nav.sobre': 'About us',
    'footer.copy': 'Created with Astro',
  },
} as const;

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in ui) return lang as keyof typeof ui;
  return 'ca'; // Idioma per defecte
}

export function useTranslations(lang: keyof typeof ui) {
  return function t(key: keyof typeof ui[typeof lang]) {
    return ui[lang][key] || ui['ca'][key];
  }
}
