// Shared language codes. Only the portal links in the current HTML are selectable.
(() => {
  'use strict';

  const key = 'mateconmauricio.language';
  const dismissalKey = 'mateconmauricio.languageSuggestionDismissed';
  const week = 7 * 24 * 60 * 60 * 1000;
  const languages = Object.freeze([
    ['es-CR', 'es', 'SPA'], ['en', 'en', 'ENG'], ['pt-BR', 'pt', 'POR'],
    ['fr', 'fr', 'FRA'], ['it', 'it', 'ITA'], ['de', 'de', 'DEU'],
    ['ru', 'ru', 'RUS'], ['zh-Hans', 'zh', 'ZHO'], ['ja', 'ja', 'JPN'],
    ['ko', 'ko', 'KOR'], ['ar', 'ar', 'ARA'], ['hi', 'hi', 'HIN'],
    ['id', 'id', 'IND'], ['tr', 'tr', 'TUR'], ['vi', 'vi', 'VIE'],
    ['pl', 'pl', 'POL']
  ].map(([code, base, funciones]) => Object.freeze({
    code, base, geometria: base, funciones, estadistica: base, dir: base === 'ar' ? 'rtl' : 'ltr'
  })));

  // Stored values use the exact common codes. Browser locales may have other regions.
  function find(code) {
    return languages.find(language => language.code === code);
  }

  function fromLocale(tag) {
    if (typeof tag !== 'string') return;
    try {
      const locale = new Intl.Locale(tag);
      if (locale.language === 'zh' && locale.maximize().script !== 'Hans') return;
      return languages.find(language => language.base === locale.language);
    } catch {
      return undefined;
    }
  }

  function read() {
    try {
      return find(localStorage.getItem(key))?.code;
    } catch {
      return undefined;
    }
  }

  function remember(code) {
    if (!find(code)) return false;
    try {
      localStorage.setItem(key, code);
      return true;
    } catch {
      return false;
    }
  }

  // A visit alone must never replace a saved choice.
  function resolveLab(lab, legacy) {
    const explicit = find(new URLSearchParams(location.search).get('lang'));
    const previous = languages.find(item => item[lab] === legacy);
    const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
    const choice = explicit || find(read()) || previous ||
      locales.map(fromLocale).find(Boolean) || find('es-CR');
    return choice[lab];
  }

  function selectLab(lab, value) {
    const item = languages.find(language => language[lab] === value);
    if (!item) return;
    remember(item.code);
    // Keep the current document, other parameters, fragment and math state.
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', item.code);
      window.history.replaceState(window.history.state, '', url);
    } catch {
      // A local file may disallow history changes.
    }
  }

  function portalLink(base, link) {
    const item = languages.find(language => language.base === base);
    if (!item) return;
    const path = item.code === 'es-CR' ? './' : './' + item.code.toLowerCase() + '/';
    link.href = path + (location.protocol === 'file:' ? 'index.html' : '');
    link.hreflang = item.code;
    link.hidden = false;
  }

  window.MateLanguages = Object.freeze({
    languages, find, fromLocale, read, remember, resolveLab, selectLab, portalLink
  });

  const picker = document.querySelector('[data-language-picker]');
  if (!picker) return;
  const trigger = picker.querySelector('summary');
  const current = document.documentElement.lang;
  const choices = new Map();
  const hint = document.querySelector('[data-language-hint]');
  const suggestion = hint.querySelector('a');
  let expiryTimer;

  // Only the last dismissed suggestion is stored. Never write a language choice here.
  function dismissalTimeLeft(code, source) {
    try {
      const entry = JSON.parse(localStorage.getItem(dismissalKey));
      const remaining = entry?.expiresAt - Date.now();
      if (entry?.from === current && entry.to === code && entry.source === source &&
          Number.isSafeInteger(entry.expiresAt) && remaining > 0 && remaining <= week) {
        return remaining;
      }
    } catch {
      // Storage may be blocked or contain an invalid record.
    }
    return 0;
  }

  function choose(event) {
    const code = event.currentTarget.hreflang;
    if (!choices.has(code)) return;
    remember(code);
    if (code === current && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      hint.hidden = true;
      closePicker();
    }
  }

  for (const link of picker.querySelectorAll('a[hreflang]')) {
    if (!find(link.hreflang)) continue;
    // Directory URLs on GitHub Pages, explicit files in a downloaded copy.
    if (location.protocol === 'file:') link.href = new URL('index.html', link.href);
    choices.set(link.hreflang, link);
    link.addEventListener('click', choose);
  }

  function showSuggestion() {
    clearTimeout(expiryTimer);
    const saved = read();
    const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
    const code = saved || locales.map(tag => fromLocale(tag)?.code).find(c => choices.has(c));
    const link = choices.get(code);
    hint.hidden = true;
    if (!link || code === current) return;

    const remaining = dismissalTimeLeft(code, saved ? 'saved' : 'browser');
    if (remaining) {
      expiryTimer = setTimeout(showSuggestion, remaining);
      return;
    }

    hint.querySelector('[data-browser]').hidden = Boolean(saved);
    hint.querySelector('[data-saved]').hidden = !saved;
    suggestion.lang = suggestion.hreflang = code;
    suggestion.href = link.href;
    suggestion.textContent = link.textContent.trim();
    hint.hidden = false;
  }

  function closePicker() {
    picker.open = false;
    trigger.focus({ preventScroll: true });
  }

  suggestion.addEventListener('click', choose);
  hint.querySelector('button').addEventListener('click', () => {
    hint.hidden = true;
    trigger.focus({ preventScroll: true });
    const entry = {
      from: current,
      to: suggestion.hreflang,
      source: hint.querySelector('[data-saved]').hidden ? 'browser' : 'saved',
      expiresAt: Date.now() + week
    };
    try {
      localStorage.setItem(dismissalKey, JSON.stringify(entry));
    } catch {
      // The notice still closes on this page without a persistent write.
    }
    expiryTimer = setTimeout(showSuggestion, week);
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) closePicker();
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
  });
  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  window.addEventListener('pageshow', () => {
    picker.open = false;
    showSuggestion();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === dismissalKey || event.key === null) showSuggestion();
  });
})();
