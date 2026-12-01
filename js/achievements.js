import { raceResults } from '../data/archive.js';
import { $ } from './dom.js';
import { t } from './i18n.js';
import { escapeHtml } from './safe.js';

/** Pas pod hero: trzy wyniki z Le Mans 24H. */
export function renderHeadline() {
  const root = $('[data-headline]');
  if (!root) return;
  const top = ['lm24-hy', 'lm24-gt3', 'lm24-lmp2'].map((id) => raceResults.find((item) => item.id === id));
  root.innerHTML = `<p class="headline__event">Le Mans 24H 2026</p><ul>${top.map((item) => `<li><b>${escapeHtml(item.result)}</b><span><strong>${escapeHtml(item.class)}</strong><small>${escapeHtml(item.people.join(' / '))}</small></span></li>`).join('')}</ul>`;
}

export function renderAchievements() {
  const results = $('[data-results]');
  if (!results) return;
  results.innerHTML = `
    <ul class="results__list">${raceResults.map((item) => `
      <li class="result${item.result === 'P1' ? ' is-win' : ''}${/^P\d+$/.test(item.result) ? '' : ' is-text'}"><span class="result__place">${escapeHtml(item.result)}</span><div><strong>${escapeHtml(item.event)}</strong><small>${escapeHtml(item.people.join(' / '))}</small></div><span class="result__class">${escapeHtml(item.class)}</span></li>`).join('')}</ul>`;
}
