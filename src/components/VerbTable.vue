<template>
  <section class="verb-table">
    <h2>{{ t(titleKey) }}</h2>
    <div class="controls" v-if="mode === 'practice'">
      <label>
        {{ t('controls.showAnswers') }}
        <input type="checkbox" v-model="showAnswers" />
      </label>
    </div>
    <table>
      <thead>
        <tr>
          <th>{{ t('table.pronouns') }}</th>
          <th v-for="verb in verbs" :key="verb.name" :colspan="isNork ? 2 : 1">{{ verb.name }}</th>
        </tr>
        <tr v-if="isNork">
          <th></th>
          <template v-for="verb in verbs" :key="verb.name + '-cols'">
            <th>{{ t('table.singular') }}</th>
            <th>{{ t('table.plural') }}</th>
          </template>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pronoun in pronouns" :key="pronoun">
          <th>{{ t('pronoun.' + pronoun) }}</th>
          <template v-for="verb in verbs" :key="pronoun + verb.name">
            <!-- NOR: single column -->
            <td v-if="!isNork">
              <input
                v-if="mode === 'practice'"
                :class="cellClass(pronoun, verb, 'singular')"
                v-model="answers[verb.name][pronoun].singular"
                @input="validate(pronoun, verb.name)"
                :placeholder="placeholder(pronoun, verb.name, 'singular')"
              />
              <span v-else>{{ verb.forms[pronoun].singular }}</span>
            </td>
            <!-- NORK: dos columnas (singular y plural) -->
            <template v-else>
              <td>
                <input
                  v-if="mode === 'practice'"
                  :class="cellClass(pronoun, verb, 'singular')"
                  v-model="answers[verb.name][pronoun].singular"
                  @input="validate(pronoun, verb.name)"
                  :placeholder="placeholder(pronoun, verb.name, 'singular')"
                />
                <span v-else>{{ verb.forms[pronoun].singular }}</span>
              </td>
              <td>
                <input
                  v-if="mode === 'practice'"
                  :class="cellClass(pronoun, verb, 'plural')"
                  v-model="answers[verb.name][pronoun].plural"
                  @input="validate(pronoun, verb.name)"
                  :placeholder="placeholder(pronoun, verb.name, 'plural')"
                />
                <span v-else>{{ verb.forms[pronoun].plural }}</span>
              </td>
            </template>
          </template>
        </tr>
      </tbody>
    </table>
    <div v-if="mode === 'practice'" class="summary">
      <strong>{{ t('summary.correct', { correct: correctCount, total: totalCount }) }}</strong>
      <button @click="reset">{{ t('summary.reset') }}</button>
    </div>
  </section>
</template>

<script>
import { t } from '../i18n';
export default {
  name: 'VerbTable',
  props: {
    titleKey: String,
    verbs: Array, // [{ name, forms: { pronoun: { singular, plural } } }]
    pronouns: Array,
    mode: { type: String, default: 'study' }, // 'study' | 'practice'
    section: String // 'NOR' | 'NORK'
  },
  data() {
    return {
      showAnswers: false,
      answers: this.buildInitialAnswers(),
      correctness: {}
    };
  },
  computed: {
    isNork() {
      return this.section === 'NORK';
    },
    totalCount() {
      // NOR: only singular (1 per cell), NORK: singular + plural (2 per cell)
      const multiplier = this.isNork ? 2 : 1;
      return this.verbs.length * this.pronouns.length * multiplier;
    },
    correctCount() {
      return Object.values(this.correctness).filter(Boolean).length;
    }
  },
  methods: {
    t, // expose translation function
    buildInitialAnswers() {
      const obj = {};
      this.verbs.forEach(v => {
        obj[v.name] = {};
        this.pronouns.forEach(p => {
          obj[v.name][p] = { singular: '', plural: '' };
        });
      });
      return obj;
    },
    key(pronoun, verbName, number) {
      return `${verbName}::${pronoun}::${number}`;
    },
    validate(pronoun, verbName) {
      const verb = this.verbs.find(v => v.name === verbName);
      if (!verb) return;
      ['singular', 'plural'].forEach(num => {
        const expected = verb.forms[pronoun][num];
        const given = this.answers[verbName][pronoun][num].trim();
        this.correctness[this.key(pronoun, verbName, num)] = given !== '' && given === expected;
      });
    },
    cellClass(pronoun, verb, number) {
      const k = this.key(pronoun, verb.name, number);
      if (this.showAnswers) return 'show';
      if (!(k in this.correctness)) return '';
      return this.correctness[k] ? 'ok' : 'err';
    },
    placeholder(pronoun, verbName, number) {
      if (this.showAnswers) {
        const verb = this.verbs.find(v => v.name === verbName);
        return verb.forms[pronoun][number];
      }
      return '';
    },
    reset() {
      this.answers = this.buildInitialAnswers();
      this.correctness = {};
      this.showAnswers = false;
    }
  }
};
</script>

<style scoped>
.verb-table {
  margin: 2rem 0;
  overflow: auto;
  padding: 1.2rem 1.2rem 1.4rem;
  background: var(--color-surface);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 16px var(--color-shadow);
  position: relative;
  border: 1px solid var(--color-border);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  animation: scale-in 0.5s ease both;
}
.verb-table:hover {
  box-shadow: 0 8px 32px var(--color-shadow);
  transform: translateY(-3px);
}

h2 {
  margin-bottom: 1rem;
  font-size: 1.3rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -.02em;
}

.controls {
  margin-bottom: .9rem;
  display: flex;
  align-items: center;
  gap: .85rem;
  font-size: .88rem;
  padding: .6rem .8rem;
  background: var(--color-surface-alt);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
}
.controls label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: .5rem;
  transition: color 0.2s ease;
}
.controls label:hover { color: var(--color-primary); }
.controls input[type="checkbox"] {
  transform: scale(1.2);
  cursor: pointer;
  accent-color: var(--color-primary);
}

table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  min-width: 900px;
  font-size: .92rem;
}

th, td {
  padding: .5rem .7rem;
  text-align: center;
  transition: all 0.2s ease;
}

thead th {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 2;
  font-weight: 600;
  letter-spacing: .3px;
  text-transform: uppercase;
  font-size: .8rem;
}
thead tr:first-child th {
  box-shadow: 0 3px 8px rgba(0,0,0,.2);
  border-bottom: 2px solid rgba(255,255,255,.2);
}
thead tr:first-child th:first-child {
  border-top-left-radius: var(--radius-sm);
}
thead tr:first-child th:last-child {
  border-top-right-radius: var(--radius-sm);
}

tbody th {
  background: var(--color-surface-alt);
  font-weight: 600;
  text-align: left;
  border-left: 3px solid var(--color-primary);
  color: var(--color-primary);
}

tbody tr:nth-child(even) td {
  background: rgba(0,0,0,.02);
}
:root[data-theme='dark'] tbody tr:nth-child(even) td {
  background: rgba(255,255,255,.02);
}

tbody tr { transition: all 0.2s ease; }
tbody tr:hover td, tbody tr:hover th {
  background: linear-gradient(90deg, rgba(0,105,92,.08), transparent);
  transform: scale(1.005);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme='light']) tbody tr:hover td,
  :root:not([data-theme='light']) tbody tr:hover th {
    background: linear-gradient(90deg, rgba(38,166,154,.12), transparent);
  }
}
:root[data-theme='dark'] tbody tr:hover td,
:root[data-theme='dark'] tbody tr:hover th {
  background: linear-gradient(90deg, rgba(38,166,154,.12), transparent);
}

td {
  border: 1px solid var(--color-border);
}
tbody th {
  border: 1px solid var(--color-border);
}

input {
  width: 100%;
  padding: .35rem .5rem;
  text-align: center;
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  background: rgba(0,0,0,.025);
  color: var(--color-text);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  font-size: .9rem;
}
input:hover {
  background: rgba(0,0,0,.04);
  border-color: var(--color-border);
}
input:focus {
  outline: none;
  border-color: var(--color-primary);
  background: #fff;
  color: #181818;
  box-shadow: 0 0 0 3px rgba(0,105,92,.12), 0 2px 8px rgba(0,0,0,.1);
  transform: scale(1.02);
}

/* Dark mode styles for inputs */
@media (prefers-color-scheme: dark){
  :root:not([data-theme='light']) input {
    background: rgba(255,255,255,.05);
    color: var(--color-text);
  }
  :root:not([data-theme='light']) input:hover {
    background: rgba(255,255,255,.08);
  }
  :root:not([data-theme='light']) input:focus {
    background: #1f2424;
    color: #ffffff;
    box-shadow: 0 0 0 3px rgba(38,166,154,.2), 0 2px 8px rgba(0,0,0,.3);
  }
}
:root[data-theme='dark'] input {
  background: rgba(255,255,255,.05);
  color: var(--color-text);
}
:root[data-theme='dark'] input:hover {
  background: rgba(255,255,255,.08);
}
:root[data-theme='dark'] input:focus {
  background: #1f2424;
  color: #ffffff;
  box-shadow: 0 0 0 3px rgba(38,166,154,.2), 0 2px 8px rgba(0,0,0,.3);
}


.summary {
  margin-top: 1rem;
  display: flex;
  gap: 1.2rem;
  align-items: center;
  flex-wrap: wrap;
  font-size: .88rem;
  padding: .8rem 1rem;
  background: var(--color-surface-alt);
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
}
.summary strong {
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-hover));
  color: #fff;
  padding: .5rem .9rem;
  border-radius: var(--radius-sm);
  box-shadow: 0 3px 10px rgba(0,0,0,.2);
  font-weight: 600;
  letter-spacing: .3px;
}
.summary button {
  background: linear-gradient(135deg, var(--color-accent), #ffa000);
  color: #222;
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
.summary button::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(135deg, transparent, rgba(255,255,255,.3));
  opacity: 0;
  transition: opacity 0.25s ease;
}
.summary button:hover::before { opacity: 1; }
.summary button:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 6px 20px rgba(0,0,0,.25);
}
.summary button:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 0 2px 8px rgba(0,0,0,.2);
}

@media (max-width: 960px){
  .verb-table { padding: .9rem .75rem 1.1rem; }
  table { min-width: 720px; font-size: .88rem; }
  h2 { font-size: 1.15rem; }
}
</style>
