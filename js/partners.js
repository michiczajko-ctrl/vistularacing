import { site } from '../data/site.js';
import { partners } from '../data/archive.js';
import { $ } from './dom.js';
import { lang, t } from './i18n.js';
import { escapeHtml, safeUrl } from './safe.js';

const external = 'target="_blank" rel="noopener noreferrer"';

// 24x24, currentColor; "simgrid" is a generic starting grid, not the official logo
const icons = {
  facebook: 'M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.08V12h3.02V9.36c0-2.98 1.78-4.63 4.5-4.63 1.3 0 2.67.23 2.67.23v2.93h-1.5c-1.48 0-1.95.92-1.95 1.86V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12z',
  youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.5 15.6V8.4l6.3 3.6z',
  twitch: 'M4.5 0 1.5 4.5v16h5.5V24h3l3.5-3.5H18l5-5V0zM21 14.5 17.5 18H12l-3 3v-3H4.5V2H21zM16 6h2v6h-2zm-5.5 0h2v6h-2z',
  simgrid: 'M3 3h6v6H3zm12 0h6v6h-6zM9 9h6v6H9zm-6 6h6v6H3zm12 0h6v6h-6z'
};

export function renderPartners() {
  const root = $('[data-partners]');
  if (!root) return;
  root.innerHTML = partners.map((partner) => `
    <li class="partner${partner.internal ? ' partner--internal' : ''}${partner.featured ? ' partner--featured' : ''}">
      <div class="partner__logo"><img src="${escapeHtml(partner.logo)}" alt="${escapeHtml(t('Logo ') + partner.name)}" loading="lazy"></div>
      <h3>${escapeHtml(partner.name)}</h3>
      ${partner.internal ? `<p class="partner__tag">${escapeHtml(t('Dział wewnętrzny'))}</p>` : ''}
      <p>${escapeHtml(partner.description || t('Partner Vistula Racing.'))}</p>
      <div class="partner__links">
        ${partner.storyId ? `<a class="link-more" href="#${escapeHtml(partner.storyId)}">${escapeHtml(t('Historia współpracy'))}</a>` : ''}
        ${partner.url ? `<a class="link-more" href="${escapeHtml(safeUrl(partner.url))}" ${external}>${escapeHtml(t('Strona partnera'))}</a>` : ''}
      </div>
      ${partner.socials ? `<div class="partner__socials">${partner.socials.map((social) => {
        const label = escapeHtml(`${partner.name} - ${social.name}`);
        return `<a href="${escapeHtml(safeUrl(social.url))}" ${external} aria-label="${label}" title="${label}"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${icons[social.id]}"/></svg></a>`;
      }).join('')}</div>` : ''}
    </li>`).join('');
}

export function renderRecruitmentPanel() {
  const root = $('[data-recruitment]');
  if (!root) return;
  const { recruitment } = site;
  const next = lang === 'en' ? t(recruitment.nextRecruitment) : recruitment.nextRecruitment;
  root.innerHTML = `
    <p class="status"><span class="visually-hidden">${escapeHtml(t('Status naboru'))}:</span> ${escapeHtml(recruitment.label)}</p>
    <p>${escapeHtml(next)}</p>
    <ul class="chips" aria-label="${escapeHtml(t('Programy'))}">${recruitment.programs.map((program) => `<li>${escapeHtml(program)}</li>`).join('')}</ul>
    <a class="btn btn-primary" href="${escapeHtml(safeUrl(recruitment.ctaUrl))}" ${external}>${escapeHtml(t(recruitment.ctaLabel))}</a>`;
}

export function renderFooter() {
  const socials = $('[data-footer-socials]');
  if (socials) {
    socials.innerHTML = `
      <a href="mailto:${escapeHtml(site.contact.email)}">${escapeHtml(site.contact.email)}</a>
      <a href="${escapeHtml(safeUrl(site.contact.instagram))}" ${external}>Instagram</a>
      <a href="${escapeHtml(safeUrl(site.contact.tiktok))}" ${external}>TikTok</a>
      <a href="${escapeHtml(safeUrl(site.contact.discord))}" ${external}>Discord</a>`;
  }
  const year = $('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();
}
