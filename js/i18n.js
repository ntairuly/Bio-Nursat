const supportedLocales = ['en'];

function lookup(dictionary, key) {
  return key.split('.').reduce((value, part) => {
    return value && Object.hasOwn(value, part) ? value[part] : undefined;
  }, dictionary);
}

export function createTranslator(dictionary, english = dictionary) {
  return (key, fallback = '') => lookup(dictionary, key) ?? lookup(english, key) ?? fallback;
}

export async function loadLocale(requested = 'en') {
  const locale = supportedLocales.includes(requested) ? requested : 'en';
  async function fetchDictionary(code) {
    const response = await fetch(new URL(`../translations/${code}.json`, import.meta.url));
    if (!response.ok) throw new Error(`Could not load locale: ${code}`);
    return response.json();
  }
  const english = await fetchDictionary('en');
  if (locale === 'en') return { locale, t: createTranslator(english) };

  try {
    return { locale, t: createTranslator(await fetchDictionary(locale), english) };
  } catch {
    return { locale: 'en', t: createTranslator(english) };
  }
}
