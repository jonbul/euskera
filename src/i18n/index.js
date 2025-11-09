import { ref, watch } from 'vue';
import eu from './eu.json';
import es from './es.json';

const messages = { eu, es };
const DEFAULT_LOCALE = 'eu';
const SUPPORTED = Object.keys(messages);

// Load saved language if it exists and is valid
let initial = DEFAULT_LOCALE;
if (typeof localStorage !== 'undefined') {
  const saved = localStorage.getItem('locale');
  if (saved && SUPPORTED.includes(saved)) initial = saved;
}

export const currentLocale = ref(initial);

// Automatically save when changed
watch(currentLocale, (val) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('locale', val);
  }
});

export function setLocale(locale) {
  if (messages[locale]) currentLocale.value = locale;
}

export function t(key, params = {}) {
  const dict = messages[currentLocale.value] || {};
  let template = dict[key] || key;
  return template.replace(/{(\w+)}/g, (_, k) => params[k] !== undefined ? params[k] : `{${k}}`);
}
