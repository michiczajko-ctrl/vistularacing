import { $ } from './dom.js';

/*
 * Ruch sterowany z JS: słowa tytułu w maskach i stan nagłówka.
 * Scroll (pasek postępu, parallax) robi CSS scroll-driven animations w styles/motion.css.
 */
const media = (query) => window.matchMedia?.(query).matches ?? false;
const reduce = () => media('(prefers-reduced-motion: reduce)');

function progressBar() {
  const header = $('.site-header');
  if (header) header.insertAdjacentHTML('beforeend', '<div class="progress" aria-hidden="true"><i></i></div>');
}

/** Tytuł hero: każde słowo w masce, wjeżdża po kolei. Etykieta zostaje na h1, więc czytnik czyta całość. */
function splitWords(el) {
  const label = (el.innerText || el.textContent).replace(/\s+/g, ' ').trim();
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const mask = document.createElement('span');
          const word = document.createElement('span');
          mask.className = 'w';
          word.textContent = part;
          word.style.setProperty('--i', String(i++));
          mask.append(word);
          frag.append(mask);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') walk(child);
    });
  };
  el.setAttribute('aria-label', label);
  walk(el);
  el.classList.add('js-split');
}

export function initWow() {
  progressBar();
  headerState();
  if (reduce()) { document.documentElement.classList.add('is-ready'); return; }
  const title = $('.hero h1');
  if (title) splitWords(title);
  // dwie klatki przerwy, żeby przejście słów tytułu wystartowało
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('is-ready')));
}

/** Przezroczysty nagłówek na hero, szkło po przewinięciu. */
function headerState() {
  const header = $('.site-header');
  if (!header) return;
  const set = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  set();
  window.addEventListener('scroll', set, { passive: true });
}

