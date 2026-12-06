export const locales = ['en','ru','kz'];
const dictionaries = new Map();
export async function fetchDictionary(code, signal) {
  const url = new URL('../translations/' + code + '.json', import.meta.url);
  url.search = new URL(import.meta.url).search;
  const response = await fetch(url, {signal});
  if (!response.ok) throw Error(response.statusText);
  dictionaries.set(code, await response.json());
}
const warned = new Set();
export function translator(locale) {
  return (key, fallback = '') => {
    const lookup = code => key.split('.').reduce((node, part) => node?.[part], dictionaries.get(code));
    const value = lookup(locale);
    if (value != null) return value;
    if (dictionaries.has(locale) && !warned.has(locale + key)) {
      console.warn('Missing translation:', locale, key);
      warned.add(locale + key);
    }
    return lookup('en') ?? fallback;
  };
}
