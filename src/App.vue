<script setup>
import { ref, computed } from 'vue';
import VerbTable from './components/VerbTable.vue';
import {
  PRONOUNS_NOR, PRONOUNS_NORK,
  NOR_ORAINALDIA, NOR_LEHENALDIA,
  NORK_ORAINALDIA_UKAN_EDUKI_JAKIN, NORK_ORAINALDIA_EKARRI_ERAMAN,
  NORK_LEHENALDIA_UKAN_EDUKI_JAKIN, NORK_LEHENALDIA_EKARRI_ERAMAN,
  expandNorData
} from './data/verbTables.js';
import { t, currentLocale } from './i18n';
import { currentTheme, toggleTheme } from './theme.js';

const section = ref('NOR');
const mode = ref('study'); // study | practice

const norSets = [expandNorData(NOR_ORAINALDIA), expandNorData(NOR_LEHENALDIA)];
const norkSets = [
  NORK_ORAINALDIA_UKAN_EDUKI_JAKIN,
  NORK_ORAINALDIA_EKARRI_ERAMAN,
  NORK_LEHENALDIA_UKAN_EDUKI_JAKIN,
  NORK_LEHENALDIA_EKARRI_ERAMAN
];

const activeSets = computed(() => section.value === 'NOR' ? norSets : norkSets);
const pronouns = computed(() => section.value === 'NOR' ? PRONOUNS_NOR : PRONOUNS_NORK);

</script>

<template>
  <div class="app">
    <header class="header-bar">
      <h1 class="site-title">{{ t('app.title') }}</h1>
      <div class="header-controls">
        <button class="theme-toggle" @click="toggleTheme" :aria-label="t('theme.toggle')">
          <span v-if="currentTheme==='dark'" class="icon" aria-hidden="true">☀️</span>
          <span v-else class="icon" aria-hidden="true">🌙</span>
          <span class="label">{{ currentTheme==='dark' ? t('theme.light') : t('theme.dark') }}</span>
        </button>
        <div class="locale">
          <label>
            <select v-model="currentLocale">
              <option value="eu">Euskara</option>
              <option value="es">Castellano</option>
            </select>
          </label>
        </div>
      </div>
    </header>

    <p class="intro">{{ t('app.intro') }}</p>

    <div class="top-bar">
      <div class="tabs">
        <button :class="{active: section==='NOR'}" @click="section='NOR'">{{ t('tabs.nor') }}</button>
        <button :class="{active: section==='NORK'}" @click="section='NORK'">{{ t('tabs.nork') }}</button>
      </div>
      <div class="modes">
        <label>
          <input type="radio" value="study" v-model="mode"> {{ t('mode.study') }}
        </label>
        <label>
          <input type="radio" value="practice" v-model="mode"> {{ t('mode.practice') }}
        </label>
      </div>
    </div>

    <div class="tables">
      <VerbTable v-for="set in activeSets" :key="set.titleKey" :title-key="set.titleKey" :verbs="set.verbs" :pronouns="pronouns" :mode="mode" :section="section" />
    </div>

    <footer>
      <small>{{ t('footer.source') }}</small>
    </footer>
  </div>
</template>

<style scoped>
.app {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem;
  font-family: system-ui, sans-serif;
  animation: fade-in 0.6s ease;
}
.intro {
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
  line-height: 1.6;
  opacity: .85;
  animation: slide-in 0.7s ease 0.1s both;
}

.header-bar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: .95rem 1.3rem;
  margin-bottom: 1.5rem;
  background: var(--color-surface);
  box-shadow: 0 4px 20px var(--color-shadow);
  border-radius: var(--radius-md);
  backdrop-filter: blur(10px);
  border: 1px solid var(--color-border);
  animation: slide-in 0.5s ease both;
  transition: all 0.3s ease;
}
.header-bar:hover {
  box-shadow: 0 6px 28px var(--color-shadow);
}

.site-title {
  font-size: 1.5rem;
  line-height: 1.1;
  margin: 0;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
  letter-spacing: -.02em;
}

.header-controls {
  display: flex;
  gap: .85rem;
  align-items: center;
}

.theme-toggle {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  color: #fff;
  border: none;
  padding: .55rem 1rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-weight: 600;
  letter-spacing: .4px;
  box-shadow: 0 3px 10px rgba(0,0,0,.2);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.theme-toggle::before {
  content: '';
  position: absolute;
  top: 0; left: -100%; right: 0; bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent);
  transition: left 0.5s ease;
}
.theme-toggle:hover::before {
  left: 100%;
}
.theme-toggle:hover {
  background: linear-gradient(135deg, var(--color-primary-hover), var(--color-primary));
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 6px 20px rgba(0,0,0,.25);
}
.theme-toggle:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 0 2px 8px rgba(0,0,0,.2);
}
.theme-toggle .icon {
  font-size: 1.15rem;
  animation: pulse 3s ease infinite;
}
.theme-toggle .label { font-size: .82rem; }

.locale label {
  display: flex;
  flex-direction: column;
  gap: .4rem;
  font-size: .68rem;
  font-weight: 600;
}
.locale select {
  padding: .5rem .8rem;
  border: 1px solid var(--color-border);
  background: var(--color-surface-alt);
  color: var(--color-text);
  border-radius: var(--radius-sm);
  font-size: .82rem;
  cursor: pointer;
  transition: all 0.2s ease;
}
.locale select:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(0,0,0,.1);
}
.locale select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(0,105,92,.15);
}
:root[data-theme='dark'] .locale select:focus {
  box-shadow: 0 0 0 3px rgba(38,166,154,.25);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme='light']) .locale select:focus {
    box-shadow: 0 0 0 3px rgba(38,166,154,.25);
  }
}


.top-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: .85rem 1.1rem;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  box-shadow: 0 2px 12px var(--color-shadow);
  border: 1px solid var(--color-border);
  animation: slide-in 0.6s ease 0.15s both;
  transition: all 0.3s ease;
}
.top-bar:hover {
  box-shadow: 0 4px 16px var(--color-shadow);
}

.tabs { display: flex; gap: .5rem; }
.tabs button {
  padding: .6rem 1.1rem;
  border: 2px solid var(--color-primary);
  background: transparent;
  cursor: pointer;
  border-radius: var(--radius-sm);
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: .5px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}
.tabs button::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: var(--color-primary);
  opacity: 0;
  transition: opacity 0.25s ease;
  z-index: -1;
}
.tabs button.active {
  background: var(--color-primary);
  color: #fff;
  box-shadow: 0 3px 10px rgba(0,105,92,.3);
}
.tabs button.active::before { opacity: 1; }
.tabs button:not(.active):hover {
  background: var(--color-primary-hover);
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,.15);
}
.tabs button:not(.active):active {
  transform: translateY(0);
}

.modes { display: flex; gap: .5rem; }
.modes label {
  margin-right: .5rem;
  cursor: pointer;
  font-size: .9rem;
  display: flex;
  align-items: center;
  gap: .4rem;
  padding: .4rem .7rem;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}
.modes label:hover {
  background: var(--color-surface-alt);
}
.modes input[type="radio"] {
  cursor: pointer;
  transform: scale(1.15);
  accent-color: var(--color-primary);
}

.tables {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

footer {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  text-align: center;
  color: #777;
  font-size: .78rem;
  animation: fade-in 1s ease 0.3s both;
}

@media (max-width: 760px){
  .header-bar {
    flex-direction: column;
    align-items: flex-start;
    padding: .85rem 1rem;
  }
  .header-controls {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;
  }
  .site-title { font-size: 1.25rem; }
  .top-bar { padding: .75rem .9rem; }
}

@media (prefers-color-scheme: dark){
  .top-bar { background: var(--color-surface-alt); }
  footer { color: #999; }
}
</style>
