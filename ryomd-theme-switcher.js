/* RYOMD NONTON theme switcher. Include after the theme CSS. */
(() => {
  'use strict';
  const STORAGE_KEY = 'ryomd-nonton-theme';
  const root = document.documentElement;
  const valid = (value) => value === 'light' || value === 'dark';

  function readSavedTheme() {
    try {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return valid(value) ? value : null;
    } catch (_) {
      return null;
    }
  }

  function preferredTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme, persist = true) {
    const next = valid(theme) ? theme : 'light';
    root.setAttribute('data-theme', next);
    root.style.colorScheme = next;
    if (persist) {
      try { window.localStorage.setItem(STORAGE_KEY, next); } catch (_) { /* storage can be disabled */ }
    }
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(next === 'dark'));
      button.setAttribute('aria-label', next === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap');
      const label = button.querySelector('[data-theme-toggle-label]');
      if (label) label.textContent = next === 'dark' ? 'Tema gelap' : 'Tema terang';
    });
    window.dispatchEvent(new CustomEvent('ryomd:themechange', { detail: { theme: next } }));
    return next;
  }

  const initial = readSavedTheme() || (valid(root.getAttribute('data-theme')) ? root.getAttribute('data-theme') : preferredTheme());
  applyTheme(initial, false);

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      if (button.dataset.ryomdThemeBound === 'true') return;
      button.dataset.ryomdThemeBound = 'true';
      button.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    });
    applyTheme(root.getAttribute('data-theme'), false);
  });

  window.RyomdTheme = Object.freeze({
    get: () => root.getAttribute('data-theme') || 'light',
    set: (theme) => applyTheme(theme),
    toggle: () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')
  });
})();
