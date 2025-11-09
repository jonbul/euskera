import { ref, watch } from 'vue';

const DEFAULT_THEME = 'dark'; // user prefers dark mode by default
const THEMES = ['light', 'dark'];

let initial = DEFAULT_THEME;
if (typeof localStorage !== 'undefined') {
  const saved = localStorage.getItem('theme');
  if (saved && THEMES.includes(saved)) initial = saved;
}

export const currentTheme = ref(initial);

function applyTheme(theme) {
  const root = document.documentElement;
  THEMES.forEach(t => root.classList.remove(`theme-${t}`));
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
  }
  root.classList.add(`theme-${theme}`);
}

applyTheme(initial);

watch(currentTheme, (val) => {
  applyTheme(val);
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('theme', val);
  }
});

export function setTheme(theme) {
  if (THEMES.includes(theme)) currentTheme.value = theme;
}

export function toggleTheme() {
  currentTheme.value = currentTheme.value === 'dark' ? 'light' : 'dark';
}
